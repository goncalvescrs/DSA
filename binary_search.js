function search(nums, n) {
  left = 0;
  right = nums.length;

  while (left < right) {
    mid = Math.floor((left + right) / 2);

    if (nums[mid] == n) {
      return mid;
    } else if (nums[mid] < n) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return -1;
}

a = [-1, 0, 3, 5, 9, 12];

console.log(search(a, 9));
