const user = { name: "Ana", password: "secret", age: 30 };
console.log(JSON.stringify(user, ["name", "age"]));
console.log(JSON.stringify(user, (key, value) => (key === "password" ? undefined : value)));
const money = { amount: 5, toJSON() { return `${this.amount}.00 USD`; } };
console.log(JSON.stringify({ price: money }));
const deep = { list: [1, 2], when: new Date(0) };
const copy = structuredClone(deep);
copy.list.push(3);
console.log(deep.list, copy.list, copy.when instanceof Date);
