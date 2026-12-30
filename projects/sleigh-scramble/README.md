# Sleigh Scramble

A runaway Christmas sleigh keeps flipping its cargo. Get the parcels back into delivery order.

## How to play

Every switch flips part of the sleigh. Reverse the first two, three or four parcels until they read 1 to 4. Keep an eye on your remaining flips.

Use the on-screen buttons or their number keys. Undo takes back one decision. Restart resets the current stage. Finish all three stages for the final scene and choose Replay to begin again.

## Credits and AI disclosure

OpenAI Codex generated the game concept, JavaScript model, interface, original SVG drawings, writing and tests for Ayush Ojha. The browser interface uses a shared in-house layout and history controls. The game runs silently without external requests, analytics or third-party game assets.



## Development

Made for [Megamitts' Christmas Chaos 2026](https://megamitts.itch.io/). Serve the project folder with `python -m http.server` and open the local address. Run `node --test rules.test.mjs` from this folder. The browser check in `test/flow_sleigh_scramble.py` also covers touch, keyboard, undo, restart and replay.
