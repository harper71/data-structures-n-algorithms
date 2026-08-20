function containsDuplicates(nums) {
  for (let index = 0; index < nums.length - 1; index++) {
    if (nums[index] === nums[index + 1]) {
      return true;
    }
  }
  return false;
}

const isDuplicate = containsDuplicates([1, 2, 2, 3, 4, 5]);

console.log("====================================");
console.log(isDuplicate);
console.log("====================================");
