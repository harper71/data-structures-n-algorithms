function findinDataLinearTime(Data, item) {
  for (let index = 0; index < Data.length; index++) {
    if (item === Data[index]) {
      return true;
    }
  }
  return false;
}
