[![Make.fun](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![Rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/Jhoni1098/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/rank.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![Reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/Jhoni1098/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/reward.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

# Sauvage at Home: One DIY Recipe

A program that writes one short DIY recipe recreating the Dior Sauvage scent at home from its public notes — an original inspired-by formula, not the commercial one.

## The entry

> SAUVAGE AT HOME — inspired-by DIY eau de toilette (original formula, not the commercial scent).
>
> CONCENTRATE (10 ml): bergamot oil 2.0 ml; lavender oil 1.2 ml; Sichuan pepper oil 0.6 ml; star anise oil 0.4 ml; ambroxan 0.3 g pre-dissolved in 1 ml warm perfumer's alcohol; vanilla absolute 0.5 ml; perfumer's alcohol to 10 ml.
>
> MIX: base first — ambroxan solution, then vanilla; then the heart — lavender, pepper, star anise; bergamot last so the bright top stays on top. Swirl gently, never shake hard.
>
> MACERATE: seal and rest 14 days in a cool, dark place, swirling once a day.
>
> DILUTE: add 30 ml perfumer's alcohol (95% ethanol) to the 10 ml concentrate = 40 ml eau de toilette at 25% fragrance. Rest 2 more days, then filter through a coffee filter.
>
> SAFETY: patch-test 1 drop on your inner arm and wait 24 h; keep alcohol away from flame and heat; mix in a ventilated room; store upright, cool and dark, out of children's reach. Bergamot is phototoxic — avoid sun on sprayed skin.

## Why this recipe

Every material carries a measurable proportion in ml or grams, so the formula can be mixed exactly as written — no "a few drops of this, some of that". The mixing order follows real perfumery practice (base first, heart next, bright bergamot top last, so the volatile top note is not lost to over-handling), the 14-day maceration and the 25% eau de toilette dilution are stated as concrete steps with real timings, and the safety notes cover the four things a home blender actually needs: patch test, flammable alcohol, ventilation, and storage — plus the bergamot phototoxicity warning that most DIY recipes forget.

## How to run

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt` (creating `/output` if needed), checks it against the 1–1000 character gate, reads it back to verify, and prints the entry with its character count.
