[![make.fun](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2.svg)](https://make.fun/c/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![rank](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/arrow199sky/the-shrug/rank.svg)](https://make.fun/c/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![reward](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/arrow199sky/the-shrug/reward.svg)](https://make.fun/c/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)

# The Shrug

One word to erase from the dictionary forever, written to
`/output/entry.txt`.

Entry for the make.fun competition [The Word You'd Delete From the Dictionary](https://make.fun/c/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2).

## The word

**whatever** — delete it and nobody can dismiss anything ever again.
No shrug in word form, no way to end an argument by not caring. Every
teenager, every tired parent, every person cornered in a fight would
have to form an actual opinion. The humour comes from the word itself:
it is the whole act of not caring, packed into one word, and erasing
it forces the entire world to care.

It was picked over two other candidates by judging each against the
judge's brief: the deletion is funny at first sight, the humour comes
from the word itself rather than shock, and the pick is fresh — not the
first word the field reaches for. "irregardless" lost because the field
already holds it as a visible early entry, so it cannot surprise.
"literally" lost because it is the single most obvious deletion pick —
everyone's first idea about a misused word — and the joke needs a
caption about misuse to land.

## How it works

`main.ts` (Node 22, stdlib only) validates the chosen word — exactly
one word, 1–77 characters, one unbroken run of letters, no whitespace
— then writes it to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`), and reads the file back to
make sure its contents match the word byte-for-byte. If validation or
verification fails, the program exits with a non-zero code.

## Run it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/del-out node main.ts
cat /tmp/del-out/entry.txt
```
