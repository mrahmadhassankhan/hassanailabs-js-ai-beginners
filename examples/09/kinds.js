const tests = [
  () => missingName,
  () => null.length,
  () => JSON.parse("{bad"),
  () => new Array(-1),
];
for (const test of tests) {
  try {
    test();
  } catch (e) {
    console.log(`${e.name}: ${e.message}`);
  }
}
