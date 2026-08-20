class MyArray {
  constructor() {
    this.length = 0;
    this.data = {};
  }
  push(item) {
    this.data[this.length] = item;
    this.length++;
    return this.length;
  }
  get(index) {
    return this.data[index];
  }
  pop(index) {
    if (this.length === 0) return undefined;

    const lastIndex = this.length - 1;

    const lastItem = this.data[lastIndex];

    delete this.data[lastIndex];

    this.length--;
    return lastItem;
  }
  shift() {
    if (this.length === 0) return undefined;
    const firstIndex = 0;
    const firstItem = this.data[firstIndex];
    for (let index = 0; index < this.length; index++) {
      this.data[index] = this.data[index + 1];

    }
    delete this.data[this.length - 1];
    this.length--;

    return firstItem;
  }
  deleteByIndex(index) {
    if (this.length === 0) return undefined;
    this.data[index];
    for (let index = 0; index < this.length; index++) {
      this.data[index] = this.data[index + 1];

    }
    delete this.data[this.length - 1];
    this.length--;
  }
}

const MyNameArray = new MyArray();
MyNameArray.push("Water");
MyNameArray.push("Prince");
MyNameArray.push("willams");
MyNameArray.push("Ali");
console.log(MyNameArray);
MyNameArray.deleteByIndex(3)
console.log(MyNameArray);
console.log(MyNameArray.get(1));

const item = [1, 2, 3, 4, 5];
item.shift();

console.log(item);
