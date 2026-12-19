# Exercise 3 explained

The tip is 10% of 87.5, so `87.5 * 10 / 100` is 8.75, and the total is 96.25.
`toFixed(2)` turns the number into text with exactly two decimals, so 96.25 stays "96.25" and 5 would become "5.00".

Each person pays 96.25 / 4 = 24.0625. To round UP to a cent, multiply by 100 (2406.25), use `Math.ceil`
(2407), then divide by 100 (24.07). `Math.round` would give 24.06, and the waiter would be short.

`Math.floor(17 / 4)` is 4 sweets each, and `17 % 4` is 1, the remainder.

Another way for line 2: `(Math.ceil(each * 100) / 100).toFixed(2)`, which also prints "24.07", and would print
"24.10" instead of "24.1" for other bills.
