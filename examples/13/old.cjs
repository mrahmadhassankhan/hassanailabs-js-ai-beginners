// CommonJS: the older module style. Files ending in .cjs always use it.
function shout(text) {
  return text.toUpperCase() + "!";
}
module.exports = { shout };
