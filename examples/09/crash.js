function getUser(id) {
  const users = { 1: { name: "Ana" } };
  return users[id];
}
function greet(id) {
  const user = getUser(id);
  return `Hello, ${user.name}`;
}
console.log(greet(1));
console.log(greet(2));
