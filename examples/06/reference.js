const a = { score: 1 };
const b = a;
b.score = 99;
console.log(a.score, a === b);
const c = { score: 99 };
console.log(a === c);
const copy = { ...a };
copy.score = 5;
console.log(a.score, copy.score);
