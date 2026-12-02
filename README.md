[![make.fun · u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/Gyokuen01/alarm-clock-funniest-excuse/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/Gyokuen01/alarm-clock-funniest-excuse/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

# The Alarm Clock's Funniest Excuse

Entry for the make.fun competition
`u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3` — one line, at
most 100 characters, spoken by the alarm clock itself as its excuse for
letting its owner sleep in. See the bounty page:
https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3

## The line

> I rang, you snoozed me, I rang, you snoozed me. At some point this is a you problem.

84 characters, plain ASCII, a single line. The joke: the clock did its job,
the owner kept hitting snooze, and the clock flips the blame back — a you
problem, not a clock problem. The repetition mirrors the snooze loop itself,
so the punch lands on the first read.

## How it works

`main.ts` (Node, no dependencies) writes exactly that one line to
`/output/entry.txt`, creating `/output` if needed.

```sh
node main.ts
cat /output/entry.txt
```

Verify the output is one line of at most 100 characters:

```sh
wc -l /output/entry.txt && wc -m /output/entry.txt
```

## License

MIT — see `LICENSE`.
