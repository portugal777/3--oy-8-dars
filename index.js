// 1-masala
function isPalindrome(str) {
  return str === str.split('').reverse().join('');
}
console.log(isPalindrome("level"));
console.log(isPalindrome("apple"));

// 2-masala
function toBinary(num) {
  return num.toString(2);
}
console.log(toBinary(10));

// 3-masala
function swapElements(arr, i, j) {
  [arr[i], arr[j]] = [arr[j], arr[i]];
  return arr;
}
console.log(swapElements([1, 22, 13, 4], 1, 2));

// 4-masala
function letterFrequency(str) {
  return [...str].reduce((acc, ch) => {
    acc[ch] = (acc[ch] || 0) + 1;
    return acc;
  }, {});
}
console.log(letterFrequency("javascript"));

// 5-masala
function isAnagram(a, b) {
  return a.split('').sort().join('') === b.split('').sort().join('');
}
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));

// 6-masala
function longestUniqueSubstring(str) {
  let start = 0, maxLen = 0;
  let seen = {};
  for (let end = 0; end < str.length; end++) {
    const char = str[end];
    if (seen[char] >= start) start = seen[char] + 1;
    seen[char] = end;
    maxLen = Math.max(maxLen, end - start + 1);
  }
  return maxLen;
}
console.log(longestUniqueSubstring("abcabcbb"));
console.log(longestUniqueSubstring("bbbbb"));

// 7-masala
function maxSubArraySum(nums) {
  let max = nums[0], current = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    max = Math.max(max, current);
  }
  return max;
}
console.log(maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

// 8-masala
function findTwoSum(nums, target) {
  const seen = {};
  for (let num of nums) {
    const complement = target - num;
    if (seen[complement]) return [complement, num];
    seen[num] = true;
  }
  return [];
}
console.log(findTwoSum([2, 7, 11, 15], 9));

// 9-masala
function longestConsecutive(nums) {
  const set = new Set(nums);
  let longest = 0;
  for (let num of set) {
    if (!set.has(num - 1)) {
      let current = num, length = 1;
      while (set.has(current + 1)) {
        current++;
        length++;
      }
      longest = Math.max(longest, length);
    }
  }
  return longest;
}
console.log(longestConsecutive([1, 4, 200, 2, 3]));

// 10-masala
function sumPositivesAndNegatives(arr) {
  return arr.reduce((acc, num) => {
    if (num > 0) acc.positiveSum += num;
    else acc.negativeSum += num;
    return acc;
  }, { positiveSum: 0, negativeSum: 0 });
}
console.log(sumPositivesAndNegatives([1, -2, 3, -4, 5]));
