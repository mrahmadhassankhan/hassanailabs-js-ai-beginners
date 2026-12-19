console.time("loop");
let n = 0;
for (let i = 0; i < 1_000_000; i++) n += i;
console.timeEnd("loop");
function deep() {
  console.trace("Where am I?");
}
deep();
