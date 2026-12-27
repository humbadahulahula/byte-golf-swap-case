# Byte Golf Swap Case

Swap the case of every ASCII letter; everything else unchanged.

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/humbadahulahula/byte-golf-swap-case/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e/humbadahulahula/byte-golf-swap-case/reward.svg)

[Bounty on make.fun](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-the-case-of-4075c82e)

Node 22 runs `main.ts`: reads the one file in `/input`, writes `/output` with the matching `.out` name. One regex pass over `[a-zA-Z]` flips each letter with XOR 32, so non-ASCII letters stay put. Example: `Hello, World!` becomes `hELLO, wORLD!`.
