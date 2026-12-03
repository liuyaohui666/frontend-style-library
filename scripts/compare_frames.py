"""Compare same-size screenshots and optionally check a restored state."""
import argparse
from pathlib import Path

from PIL import Image, ImageChops, ImageOps


def difference_panel(first, second, offset):
    channels = ImageChops.difference(first, second).split()
    largest = channels[0]
    for channel in channels[1:]:
        largest = ImageChops.lighter(largest, channel)
    mask = largest.point(lambda value: 255 if value else 0)
    bounds = mask.getbbox()
    if bounds is not None:
        bounds = tuple(value + offset[i % 2] for i, value in enumerate(bounds))
    return ImageOps.colorize(mask, "#222222", "#ff4f82"), mask.histogram()[255], bounds


def compare_frames(before_path: Path, after_path: Path, output_path: Path, *, restored=None, region=None) -> None:
    if output_path.suffix.lower() != ".png":
        raise ValueError("Choose a new .png file for the comparison.")
    with Image.open(before_path) as source:
        size = source.size
        before = source.convert("RGBA")
    left, top, right, bottom = region or (0, 0, *size)
    if not (0 <= left < right <= size[0] and 0 <= top < bottom <= size[1]):
        raise ValueError(f"Region must have a positive area inside the original {size} frame.")
    box = (left, top, right, bottom)
    before = before.crop(box)
    targets = [("after", after_path)]
    if restored is not None:
        targets.append(("restored", restored))
    width, height = before.size
    canvas = Image.new("RGBA", (width * 3, height * len(targets)))
    messages = []
    for row, (label, target) in enumerate(targets):
        with Image.open(target) as source:
            if source.size != size:
                raise ValueError(f"Frame sizes differ: {size} and {source.size}.")
            frame = source.convert("RGBA").crop(box)
        mask, count, bounds = difference_panel(before, frame, (left, top))
        for column, image in enumerate((before, frame, mask)):
            canvas.paste(image, (column * width, row * height))
        report = f"{count} changed pixels; bounds (left, top, right, bottom): {bounds}" if count else "Identical frames (0 changed pixels)."
        messages.append(f"{label}: {report}" if restored is not None else report)
    with output_path.open("xb") as destination:
        canvas.save(destination, format="PNG")
    print("\n".join(messages))


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before", type=Path, help="Screenshot before interaction")
    parser.add_argument("after", type=Path, help="Screenshot after interaction")
    parser.add_argument("output", type=Path, help="New PNG path for the comparison")
    parser.add_argument("--restored", type=Path, help="Compare a restored screenshot with the original in a second row")
    parser.add_argument("--region", nargs=4, type=int, metavar=("LEFT", "TOP", "RIGHT", "BOTTOM"),
                        help="Inspect the same rectangle in each original frame, excluding its right and bottom edges")
    args = parser.parse_args()
    try:
        compare_frames(args.before, args.after, args.output, restored=args.restored, region=args.region)
    except (OSError, ValueError) as error:
        parser.exit(1, f"{error}\n")


if __name__ == "__main__":
    main()
