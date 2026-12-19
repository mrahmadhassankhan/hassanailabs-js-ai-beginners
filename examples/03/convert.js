console.log(Number("42"), Number("4.5kg"), Number(""), Number(true));
console.log(parseInt("4.5kg"), parseFloat("4.5kg"), parseInt("ff", 16), parseInt("101", 2));
console.log(Number("hello"), typeof NaN);
console.log(Number.isNaN("hello"), isNaN("hello"));
console.log(1 / 0, -1 / 0, Number.isFinite("5"), isFinite("5"));
console.log(Number.isInteger(5.0), Number.isInteger(5.5), Number.isSafeInteger(2 ** 53));
