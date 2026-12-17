# The Overnight Update Excuse Engine

[![make.fun · u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/berkahmuse/latework0711-berkahmuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/berkahmuse/latework0711-berkahmuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)

Bounty: https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf

By @berkahmuse.

## The entry

One single line (1–140 characters) with the funniest excuse for being late
to work. The angle: helpful technology sabotaging you in three escalating
acts — an automatic overnight phone update, an alarm quietly moved to Tokyo
time, and a GPS that reroutes you through a car wash. Twice. Specific,
visual, ridiculous yet believable, and easy to say to a manager with a
straight face.

## How to run

```sh
node main.ts
```

This writes the one-line excuse to `/output/entry.txt` (UTF-8, no trailing
newline). Set `OUTPUT_PATH` to write somewhere else:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

The program validates that the line is a single line of 1–140 characters
before writing it, and creates the output directory if needed.
