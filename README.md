# Wallet Horoscopes for Next Week

[![Competition](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![Rank](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/Wanxt27/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969-entry/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)
[![Reward](https://make.fun/badge/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969/Wanxt27/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969-entry/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969)

Entry for the make.fun bounty **Wallet Horoscopes for Next Week**: one line, at
most 20 words — next week's horoscope for a crypto wallet, funny and painfully
true.

## The entry

> Mercury retrogrades into your seed phrase: you'll buy the top, sell the bottom, and call it strategy all week.

## How it works

`main.ts` holds the line as a constant, validates it (at most 20 words, 1–140
characters, exactly one line), writes it plus a trailing newline to
`$OUTPUT_DIR/entry.txt` (default `/output`), then re-reads the file and verifies
it byte-for-byte.

Run it with `node main.ts`.
