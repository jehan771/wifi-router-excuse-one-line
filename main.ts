// SPDX-License-Identifier: MIT
// One-line Wi-Fi excuse entry: the router explains, in its own voice,
// why it dropped the connection. The line is fixed, so every run
// produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I didn't crash; I fainted, blinking red, so you'd unplug me, " +
  "wait ten seconds, and cuddle me back online.";

// The harness reads exactly one text file. Write the single line
// with no trailing newline so the entry is precisely 105 characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
