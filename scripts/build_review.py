"""Build a self-contained, offline review book from one batch of captured cases."""

import argparse
import base64
import hashlib
import html
import io
import json
import os
import re
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

from read_reviews import checked_review, index_rows, load


TEMPLATE = Path(__file__).resolve().parents[1] / "assets" / "review-book.html"
ROLES = ("context", "overview", "before", "after", "restore")
EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


def default_order(batch, cases):
    numbers = [case.get("number") for case in cases.values()]
    if any(number is not None for number in numbers):
        values = [n for n in numbers if n is not None]
        if any(type(n) is not int or n < 1 for n in values) or len(values) != len(set(values)):
            raise ValueError("案例编号重复或无效")
        if len(values) == len(cases):
            return sorted(cases, key=lambda key: cases[key]["number"])
    index = batch / "index.md"
    if index.is_file():
        links = re.findall(r"\]\((?:\./)?([^/()#]+)/index\.md(?:#[^)]*)?\)", index.read_text(encoding="utf-8-sig"))
        linked = dict.fromkeys(key for key in links if key in cases)
        if linked.keys() == cases.keys():
            return list(linked)
    return sorted(cases)


def read_image(path, thumbnail=False):
    with Image.open(path) as source:
        image = ImageOps.exif_transpose(source)
        if thumbnail:
            image.thumbnail((200, 132), Image.Resampling.LANCZOS)
        stream = io.BytesIO()
        if image.mode not in {"RGB", "RGBA", "L", "LA"}:
            image = image.convert("RGBA" if "transparency" in image.info else "RGB")
        image.save(stream, "WEBP", lossless=not thumbnail and source.format in {"PNG", "WEBP"}, quality=90)
        data = base64.b64encode(stream.getvalue()).decode("ascii")
        return {"src": "data:image/webp;base64," + data, "width": image.width, "height": image.height}


def include_images(folder, case):
    paths = {}
    for path in folder.iterdir():
        if path.stem.lower() in ROLES and path.suffix.lower() in EXTENSIONS:
            role = path.stem.lower()
            if role in paths:
                raise ValueError(f"{folder.name} 的 {role} 有多个同名图片")
            paths[role] = path
    for figure in case.get("userFeedback", []):
        name = figure["image"]
        if not all(k in figure for k in ("figure", "label", "decision")):
            raise ValueError(f"{folder.name} 的供图缺少图号、描述或取舍")
        if name in ROLES or name == "thumb":
            raise ValueError(f"{folder.name} 的供图与内置图位重名")
        paths[name] = folder / name
    extra = case.get("extraEvidence", [])
    if not isinstance(extra, list):
        raise ValueError(f"{folder.name} 的 extraEvidence 应为数组")
    used = {path.resolve() for path in paths.values()}
    for figure in extra:
        if not isinstance(figure, dict) or not all(
            isinstance(figure.get(key), str) and figure[key].strip() for key in ("file", "caption")
        ):
            raise ValueError(f"{folder.name} 的补充实拍缺少相对文件名或图注")
        name = figure["file"]
        relative = Path(name)
        if relative.is_absolute() or relative.drive or relative.suffix.lower() not in EXTENSIONS:
            raise ValueError(f"{folder.name} 的补充实拍需要案例内的相对图片路径：{name}")
        path = folder / relative
        if path.resolve() in used:
            raise ValueError(f"{folder.name} 的补充实拍与已有图位重复：{name}")
        used.add(path.resolve())
        paths[name] = path
    if not paths:
        raise ValueError(f"{folder.name} 缺少实拍图或用户供图")
    for path in paths.values():
        if not path.resolve().is_relative_to(folder.resolve()) or not path.is_file():
            raise ValueError(f"{folder.name} 的证据图不在案例目录内：{path.name}")
    images = {k: read_image(path) for k, path in paths.items()}
    sizes = {(images[k]["width"], images[k]["height"]) for k in ("before", "after", "restore") if k in images}
    if len(sizes) > 1:
        raise ValueError(f"{folder.name} 交互状态裁切尺寸不一致")
    thumb = next((paths[k] for k in ROLES if k in paths), next(iter(paths.values())))
    images["thumb"] = read_image(thumb, thumbnail=True)
    return images


def build(args):
    cases = index_rows((load(p) for p in sorted(args.batch.glob("*/case.json"))), "批次")
    order = default_order(args.batch, cases)
    ids = args.ids or order
    if len(ids) != len(set(ids)) or set(ids) - cases.keys():
        raise ValueError("--ids 需要选用批次内唯一的案例 ID")
    sequence = {key: c["number"] for key,c in cases.items() if c.get("number") is not None}
    used = set(sequence.values())
    free = (n for n in range(1, len(order) + 1) if n not in used)
    for key in order:
        if key not in sequence:
            sequence[key] = next(free)
    rows = []
    for key in ids:
        case = cases[key]
        folder = args.batch / key
        if Path(key).name != key or not folder.is_dir() or load(folder / "case.json").get("id") != key:
            raise ValueError(f"目录与案例 ID 不符：{key}")
        if not isinstance(case.get("name"), str) or not case["name"].strip() or not any(
            isinstance(case.get(k), str) and case[k].strip() for k in ("url", "source")
        ):
            raise ValueError(f"{key} 缺少名称、原页网址或静态资料来源")
        if "recordedReview" in case:
            checked_review(case["recordedReview"], key)
        rows.append({**case, "number": sequence[key], "photos": include_images(folder, case)})
    # Keep local reviews stable when the same book is rebuilt in a different directory.
    sample = sorted((row["id"], row.get("url"), row.get("source"), row.get("captureDate") or row.get("observedDate") or row.get("date")) for row in rows)
    identity = json.dumps([args.title, args.batch_id or args.batch.resolve().name, sample], ensure_ascii=False)
    key = hashlib.sha256(identity.encode()).hexdigest()[:32]
    payload = {"title": args.title, "storageKey": "frontendStyleLibrary:book:"+key, "cases": rows}
    raw = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    template = TEMPLATE.read_text(encoding="utf-8")
    if template.count("__BOOK_DATA__") != 1:
        raise ValueError("观察册模板缺少唯一的数据插槽")
    markers = {"__BOOK_TITLE__": html.escape(args.title), "__BOOK_DATA__": raw}
    content = re.sub(r"__BOOK_(?:TITLE|DATA)__", lambda match: markers[match.group()], template)
    if args.output.suffix.lower() not in {".html", ".htm"}:
        raise ValueError("输出文件需要使用 .html 或 .htm 后缀")
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w", dir=args.output.parent, encoding="utf-8", delete=False) as tmp:
        temporary = Path(tmp.name)
    try:
        temporary.write_text(content, encoding="utf-8")
        os.replace(temporary, args.output)
    finally:
        temporary.unlink(missing_ok=True)
    return len(rows)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("batch", type=Path, help="每个直接子目录含一份 case.json")
    p.add_argument("--title", required=True, help="本册标题，同时用于来源核对")
    p.add_argument("--output", required=True, type=Path, help="生成的离线 HTML")
    p.add_argument("--ids", nargs="+", help="仅收入这些案例，按所列顺序展示")
    p.add_argument("--batch-id", help="给同名批次指定稳定标识，默认取批次目录名")
    args = p.parse_args()
    if not args.title.strip():
        p.error("标题不能为空")
    try:
        count = build(args)
    except (ValueError, OSError, KeyError, TypeError) as exc:
        p.exit(1, f"生成失败：{exc}\n")
    print(f"已生成 {count} 个案例：{args.output}")


if __name__ == "__main__":
    main()
