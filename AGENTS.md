# Working on Chiptune Composer

Use skills/chiptune-composer/SKILL.md for composition and references/score.md inside that folder for the score format. Keep renders in output/ and preserve existing scores. Use only original examples in assets and previews. Keep third-party notices with the engines.

Run `python setup.py --test` and `node skills/chiptune-composer/scripts/audit.cjs` after synthesis changes. Check both example scores when editing output formats. Keep both plugin manifests and the release download link in sync.

Run `node skills/chiptune-composer/scripts/verify.cjs` for harmony. When companion skills are available, render the nine-library session with --stems and run scripts/verify_session.py from the skill folder against its output. Keep companion executables, private banks, local path overrides and generated test files outside the release.
