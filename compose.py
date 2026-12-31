"""Render a JSON score or browse the Chiptune Composer sound bank."""
import argparse
from pathlib import Path
import shutil
import subprocess

SKILL = Path(__file__).resolve().parent / "skills" / "chiptune-composer"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    action = parser.add_mutually_exclusive_group(required=True)
    action.add_argument("--score", type=Path)
    action.add_argument("--list", nargs="?", const="", dest="query", metavar="FILTER")
    action.add_argument("--show", metavar="ID")
    action.add_argument("--hear", metavar="ID")
    parser.add_argument("--out", type=Path)
    parser.add_argument("--stems", action="store_true")
    parser.add_argument("--mp3", action="store_true")
    args = parser.parse_args()
    node = shutil.which("node")
    if not node:
        parser.error("Install Node.js 18 or later")
    cmd = [node, str(SKILL / "scripts/chip.cjs")]
    if args.query is not None or args.show:
        cmd.extend(["show", args.show] if args.show else ["list", args.query])
    else:
        if args.out is None:
            parser.error("--out is required for audio")
        cmd.extend(["hear", args.hear] if args.hear else ["render", str(args.score)])
        cmd.append(str(args.out))
        if args.stems:
            cmd.append("--stems")
        if args.mp3:
            cmd.append("--mp3")
    return subprocess.call(cmd)


if __name__ == "__main__":
    raise SystemExit(main())
