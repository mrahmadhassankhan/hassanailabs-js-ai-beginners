const nums = [1, 2, 3, 4, 5];
console.log(nums.slice(1, 3), nums);
const removed = nums.splice(1, 2, 20, 30, 40);
console.log(removed, nums);
console.log([1, 2].concat([3], [4, 5]));
console.log([1, 2, 3].reverse(), new Array(3).fill(0));
console.log(Array.isArray(nums), Array.from("hey"), Array.of(7));
