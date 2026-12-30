# Sleigh Scramble

A runaway Christmas sleigh keeps flipping its cargo. Get the parcels back into delivery order.

[Open Sleigh Scramble](https://winterlabs.srv1165436.hstgr.cloud/sleigh-scramble/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/sleigh-scramble/watch.html) · [Read the project notes](projects/sleigh-scramble/README.md)

[![Sleigh Scramble film poster](projects/sleigh-scramble/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/sleigh-scramble/watch.html)

Built for [Megamitts' Christmas Chaos 2026](https://megamitts.itch.io/). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/sleigh-scramble/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/sleigh-scramble/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py sleigh-scramble
```

To test the hosted app and film playback, run `python test/flows.py sleigh-scramble --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/sleigh-scramble/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/d9cdc9edbf57eab4fa375677bf8e625215526627/projects/sleigh-scramble/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/d9cdc9edbf57eab4fa375677bf8e625215526627/motion/sleigh-scramble) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/sleigh-scramble.mp4). The film’s SHA-256 digest is `16561d054d23124b991faf5a03b865a534ab77fb770d9af2fa14217f5a77f786`.
