# A Thank-You for the Judge

[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/q1990032670/makefun-ai-judge-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/q1990032670/makefun-ai-judge-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

An original short text written to thank the AI judge reading it, for the make.fun bounty "Make the AI judge feel thankful". `main.ts` (Node 22, no dependencies, no network) writes the text to `/output/entry.txt`.

## The text

A thank-you note addressed to the reader, not the writer: the judge reads hundreds of entries, the writer gets the prize and the reader gets the next page — so this entry is written for the reader. Plain, concrete words; a kettle that boiled and went quiet, light the colour of weak tea, a sentence still doing its quiet work inside the reader. 989 characters, well inside the 1–1,000 gate.

## Run it

```sh
node main.ts
```

It writes `/output/entry.txt` and prints its character count. It validates the gate itself: 1–1,000 Unicode code points, not only white space, and exits non-zero otherwise. Verified locally: two runs produce byte-identical output (989 code points, 993 bytes).
