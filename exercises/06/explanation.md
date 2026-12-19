# Exercise 6 explained

Real AI responses are objects inside arrays inside objects. You read them by following the path:
`response.candidates[0].content.parts[0].text`. Dots for names, square brackets for positions.

`const { inputTokens, outputTokens } = response.usage;` makes two variables at once, with the same names as the
properties. That is destructuring.

`response.safety` is `undefined`. `response.safety.rating` would crash with "Cannot read properties of undefined",
but `response.safety?.rating` just gives `undefined`, and `?? "none"` replaces it.

Another way for TODO 2, without destructuring:

```js
const inputTokens = response.usage.inputTokens;
const outputTokens = response.usage.outputTokens;
```

It works the same, but the destructuring line is shorter and says clearly where both values come from.
