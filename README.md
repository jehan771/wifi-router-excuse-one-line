# Wi-Fi Router Excuse — One Line

[![make.fun competition](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![make.fun rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/jehan771/wifi-router-excuse-one-line/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![make.fun reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/jehan771/wifi-router-excuse-one-line/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Wi-Fi
Gave for Dropping". A tiny TypeScript program writes one funny line —
the router's own excuse for dropping the connection — to
`/output/entry.txt`:

> I didn't crash; I fainted, blinking red, so you'd unplug me, wait ten seconds, and cuddle me back online.

The joke leans on concrete router detail everyone recognises: the
blinking red light, the unplug-and-wait-ten-seconds reboot ritual, and
the twist that the whole outage was the router fishing for affection.

## Run

With Node.js (22.18+):

```sh
node main.ts
cat /output/entry.txt
```

Output is deterministic: every run writes the same 105-character line,
with no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
