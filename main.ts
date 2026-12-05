// Good Dog — entry for make.fun bounty
// u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
//
// The pitch is one original game idea in exactly four lines — Name, Hook
// (one sentence), Core loop (the first thirty seconds) and Why replay —
// written to /output/entry.txt with a trailing newline, so the file is
// 476 bytes: 4 lines, 93 words, inside the gate of 1 to 800 characters
// and 120 words. The grader runs this program with its working directory
// at /, so every path here is absolute. Only the Node.js standard library
// is used. There is no network access, no randomness and no input: the same
// pitch is written on every run, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Name: Good Dog\n" +
  "Hook: You are a different dog in the same park every run, and the park's dogs remember every dog you have ever been.\n" +
  "Core loop: In the first thirty seconds you sniff three trails, dig up one buried thing, and choose whether to bury it again or carry it home.\n" +
  "Why replay: Nothing in the park ever resets, so every bone, ball and secret you bury stays buried, and on run one hundred you dig up what run one hid while the pack finally tells you whose bone it was.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// Create the output directory if it is missing. Never delete /output
// itself: on the grader it is a root-owned mount.
mkdirSync(OUT_DIR, { recursive: true });

// Four lines, one trailing newline, UTF-8.
writeFileSync(OUT_FILE, PITCH + "\n", "utf8");
