function containsDuplicates(nums) {
  const ArrayLength = nums.length;
  let arrayItems = [];
  for (let index = 0; index < ArrayLength; index++) {
    let firstItem = nums[0]
    let lastItem = nums[ArrayLength]
    let middleItem = nums[nums.length / 2]
    arrayItems.push(firstItem, middleItem, lastItem)
  }
  return arrayItems
}

const isDuplicate = containsDuplicates([1, 2, 2, 3, 4, 5]);

console.log("====================================");
console.log(isDuplicate);
console.log("====================================");
