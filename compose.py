"""Render a JSON score or browse the Chiptune Composer sound bank."""
import argparse
import sys
import json
from pathlib import Path
import shutil
import subprocess

SKILL = Path(__file__).resolve().parent / "skills" / "chiptune-composer"


def main():
    argv = sys.argv[1:]
    probe = argparse.ArgumentParser(add_help=False, allow_abbrev=False)
    probe.add_argument("--score", type=Path)
    score = probe.parse_known_args(argv)[0].score
    if score and score.is_file():
        try:
            if "players" in json.loads(score.read_text(encoding="utf-8-sig")):
                argv = ["--session" + arg[len("--score"):] if arg == "--score"
                        or arg.startswith("--score=") else arg for arg in argv]
        except (ValueError, TypeError):
            pass  # Let the native renderer report the input error.
    if any(arg in ("--session", "--players", "--companions") or arg.startswith("--session=") for arg in argv):
        return subprocess.call([sys.executable, str(SKILL / "scripts/ensemble.py"), *argv])
    parser = argparse.ArgumentParser(description=__doc__, epilog="For sessions use --players or --session FILE --out DIR. See skills/chiptune-composer/scripts/ensemble.py --help.")
    action = parser.add_mutually_exclusive_group(required=True)
    action.add_argument("--score", type=Path)
    action.add_argument("--list", nargs="?", const="", dest="query", metavar="FILTER")
    action.add_argument("--chord", metavar="SYMBOL")
    action.add_argument("--chords", action="store_true")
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
    if args.chord or args.chords:
        cmd.extend(["chord", args.chord] if args.chord else ["chords"])
    elif args.query is not None or args.show:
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
