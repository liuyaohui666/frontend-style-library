"""Read a review-book export alongside one capture batch. Writes JSON to stdout only."""

import argparse
import json
from pathlib import Path


FIELDS = ("style", "check", "note")
STYLES = {"待评", "留整页", "留局部", "两者", "跳过", "专项保留", "不采纳"}
CHECKS = {"待核", "吻合", "需纠正"}


def load(path):
    with path.open(encoding="utf-8-sig") as file:
        return json.load(file)


def checked_review(value, where):
    if not isinstance(value, dict) or not all(isinstance(value.get(k), str) for k in FIELDS):
        raise ValueError(f"{where} 缺少有效的 style、check 或 note 字符串")
    if value["style"] not in STYLES or value["check"] not in CHECKS:
        raise ValueError(f"{where} 有未知风格取舍或截图核验选项，请核对原表单选项")
    return {k: value[k] for k in FIELDS}


def index_rows(rows, where):
    result = {}
    for row in rows:
        key = row.get("id") if isinstance(row, dict) else None
        if not isinstance(key, str) or not key or key in result:
            raise ValueError(f"{where} 的案例 id 重复或无效：{key!r}")
        result[key] = row
    if not result:
        raise ValueError(f"{where} 缺少案例")
    return result


def chat_fields(row):
    fields = {k: row[k] for k in ("userQuote", "siteDecision") if k in row}
    if "userFeedback" in row:
        # Older book exports add a source label to each copy of an archived figure.
        fields["userFeedback"] = [
            {k: figure[k] for k in ("figure", "image", "decision", "label")}
            for figure in row["userFeedback"]
        ]
    return fields


def compare(row, case):
    key = row["id"]
    if not case.get("name") or row.get("name") != case["name"]:
        raise ValueError(f"{key} 的名称与案例不符")
    if (row.get("url") or "") != (case.get("url") or ""):
        raise ValueError(f"{key} 的网址与案例不符")
    if not case.get("url") and (not case.get("source") or case["source"] != row.get("source")):
        raise ValueError(f"{key} 的静态资料来源与案例不符")
    for field in ("category", "number", "source"):
        if field in case and field in row and row[field] != case[field]:
            raise ValueError(f"{key} 的 {field} 与案例不符")
    current = checked_review(row, key)
    archive = checked_review(case["recordedReview"], key) if "recordedReview" in case else None
    output = {"id": key, "name": case["name"], "form": current}
    if archive is not None:
        output["archive"] = archive
    has_baseline = "recordedReview" in row
    if has_baseline != ("localChanges" in row):
        raise ValueError(f"{key} 的导出基准与本机改动字段不齐")
    if has_baseline:
        base = checked_review(row["recordedReview"], key)
        delta = {k: current[k] for k in FIELDS if current[k] != base[k]}
        if row["localChanges"] != delta:
            raise ValueError(f"{key} 的 localChanges 与表单现值／基准不符")
        if base != archive and current != archive:
            raise ValueError(f"{key} 的导出基准与当前档案不符，请对照两次来源后决定如何合并")
        output["exportBaseline"] = base
        output["explicitChanges"] = delta
    chat = chat_fields(case)
    for field, value in chat_fields(row).items():
        if field not in chat or chat[field] != value:
            raise ValueError(f"{key} 的聊天取舍 {field} 与案卷不符，请核对图号及原话")
    if chat:
        output["archivedChat"] = chat
    return output


def reconcile(source, batch, title=None, ids=None):
    data = load(source)
    if not isinstance(data, dict) or not isinstance(data.get("reviews"), list):
        raise ValueError("需要含 reviews 数组的观察册导出 JSON")
    name = data.get("collection")
    if not isinstance(name, str) or not name or (title is not None and title != name):
        raise ValueError("导出的观察册名称为空或不符合指定批次")
    rows = index_rows(data["reviews"], "导出")
    cases = index_rows((load(path) for path in sorted(batch.glob("*/case.json"))), "批次")
    if ids:
        if len(set(ids)) != len(ids) or set(ids) - cases.keys():
            raise ValueError("--ids 需要选用批次内唯一的案例 ID")
        cases = {key: cases[key] for key in ids}
    if rows.keys() != cases.keys():
        missing = sorted(cases.keys() - rows.keys())
        unknown = sorted(rows.keys() - cases.keys())
        raise ValueError(f"案例集合不符。导出缺少 {missing}，另有 {unknown}")
    return {"collection": name, "exportedAt": data.get("exportedAt"),
            "reviews": [compare(row, cases[key]) for key, row in rows.items()]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("export", type=Path, help="观察册导出的 JSON")
    parser.add_argument("batch", type=Path, help="包含各案例子目录的单个批次目录")
    parser.add_argument("--collection", help="核对原观察册标题")
    parser.add_argument("--ids", nargs="+", help="仅核对按明确子集制作的观察册")
    args = parser.parse_args()
    try:
        result = reconcile(args.export, args.batch, args.collection, args.ids)
    except (OSError, ValueError, TypeError, KeyError) as exc:
        parser.exit(1, f"核对失败：{exc}\n")
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
