function sumOfTwo(nums, target) {
  const map = new Map();
  for (let index = 0; index < nums.length; index++) {
    const complement = target - nums[index];
    console.log(complement);

    if (map.has(complement)) {
      console.log(index);

      return [map.get(complement), index];
    }

    map.set(nums[index], index);
    console.log(map);
  }
}

console.log("====================================");
console.log(sumOfTwo([0, 6, 3, 1, 10], 4));
console.log("====================================");
