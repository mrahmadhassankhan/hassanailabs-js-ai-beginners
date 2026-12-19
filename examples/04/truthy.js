console.log(Boolean(0), Boolean(""), Boolean(null), Boolean(undefined), Boolean(NaN));
console.log(Boolean("0"), Boolean(" "), Boolean([]), Boolean(-1));
console.log(!!"hello", !"hello", !0);
console.log(true && "yes", 0 && "yes", "" || "default", "Sara" || "default");
const user = null;
console.log(user && user.name);
