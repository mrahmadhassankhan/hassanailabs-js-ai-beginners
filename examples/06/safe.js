const data = { user: { name: "Ana" }, settings: null };
console.log(data.user?.name, data.profile?.name, data.settings?.theme);
console.log(data.getName?.(), data.list?.[0]);
console.log(data.settings ?? "no settings", 0 ?? 5, 0 || 5);
let a = null, b = 0, c = 1;
a ??= "filled"; b ||= 10; c &&= 99;
console.log(a, b, c);
let x;
console.log(x, typeof null, null == undefined, null === undefined);
