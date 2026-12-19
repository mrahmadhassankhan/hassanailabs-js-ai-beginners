# Exercise 4 explained

`if (age <= 12)` is checked first. Only when it is false does `else if (age >= 65)` get checked, and only when both
are false does `else` run. So exactly one price is chosen.

`switch (day)` compares `day` with each `case` using `===`. On Tuesday it takes 2 off, and `break` jumps out.
Without `break`, the code would "fall through" into the weekend case and add 1 again. Saturday and Sunday share one
block because `case "Sat":` has no code of its own: it falls through on purpose.

The ternary `age >= 18 ? "adult" : "young"` is a short if/else that gives a value.

Another way for the day: an if/else chain, which is longer but some people find clearer:

```js
if (day === "Tue") price = price - 2;
else if (day === "Sat" || day === "Sun") price = price + 1;
```
