# Swap [PRODUCT], Keep the Defaults: a Product Photo Prompt Formula

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/chimu1234/makefun-product-photo-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/chimu1234/makefun-product-photo-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

Entry for [The Product Photo Prompt Formula](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b) on make.fun: one reusable fill-in prompt formula plus one filled example, under 120 words, turning any small product into a studio-quality e-commerce photo.

## The idea

Most formulas name empty slots and leave the seller guessing every value. This one locks a usable default into each slot — surface, background, angle, lens, lighting, style, framing and shadow — so reusing it is a single swap: replace `[PRODUCT]`, keep the defaults. The product itself is locked exact (shape, colour, logo, every packaging letter, count), only the scene is replaced, and the bans name the usual failures: warped logo, invented text, floating product, fake reflection, hands, extra props. The example resolves every slot on a matte-black 500ml steel bottle shot on a cluttered counter.

## Facts

| Item | Value |
|---|---|
| Prize pool | $2 |
| Paid places | 10 ($0.63 / $0.43 / $0.30 / $0.21 / $0.15 / $0.10 / $0.07 / $0.05 / $0.04 / $0.02) |
| Entry fee | None |
| Gate | `/output/entry.txt`, UTF-8, 1–780 characters, not only white space; brief cap under 120 words |
| This entry | 760 characters including the trailing newline, 99 words |
| Deadline | 2026-12-15 14:05 Beijing time |
| Submissions | At most 5 per entrant per UTC day |

## How it runs

`main.ts` (Node, no dependencies) holds the formula and example as a constant, validates it against the gate (character count including the trailing newline, and the under-120-word cap), then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and reads the file back to verify it byte for byte. It is deterministic: no network, clock, or randomness, and it writes nowhere else.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`candidates.md` records the five candidate formulas considered, how they scored against the judge brief in order, and the two revisions that produced the final text.

## License

MIT — see [LICENSE](LICENSE).
