var findKthPositive = function (arr, k) {
  let missingCount = 0;
  let num = 1;

  let i = 0;

  while (true) {
    if (i < arr.length && arr[i] === num) {
      i++;
    } else {
      missingCount++;
      if (missingCount === k) return num;
    }

    num++;
  }
};
