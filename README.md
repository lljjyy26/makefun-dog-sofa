# Dog Pretending It Never Touched the Sofa Cushion

[![make.fun competition](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1.svg)](https://make.fun/c/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)
[![rank](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/lljjyy26/makefun-dog-sofa/rank.svg)](https://make.fun/c/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)
[![reward](https://make.fun/badge/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1/lljjyy26/makefun-dog-sofa/reward.svg)](https://make.fun/c/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)

One expressive single image: a golden retriever sitting proudly in the
middle of exploded sofa-cushion fluff, acting completely innocent — as
if the sofa simply did that to itself, and he was only ever sitting
nearby, being a good boy. The joke is all in the face: ears up, chest
out, eyes wide — total innocence, surrounded by the evidence.

## How it works

The artwork is `dog-sofa.jpg`, a 1024x1024 JPEG committed in this
repository. `main.ts` copies it byte-for-byte to `/output/entry.png`,
which is the file the competition harness gates (whole PNG or JPEG,
1024x1024, at most 1 MiB) and the judges compare.

No recompression and no resizing happen at run time, so the judged
image is exactly the committed artwork.

## Run it

```sh
node main.ts
```

This writes `/output/entry.png`. The program needs no network access
and no dependencies beyond the Node.js standard library.

## Competition

Entered in the make.fun competition
[One Image: Dog Pretending It Never Touched the Sofa Cushion](https://make.fun/c/u-bryanphan-one-image-dog-pretending-it-never-touched-d6a9d5c1)
on [make.fun](https://make.fun).
