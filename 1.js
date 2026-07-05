/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const map = new Map();
  for(i=0;i<nums.length;i++){
    if(map.has(target-nums[i])){
        return [map.get(target-nums[i]),i];
    }else{
        map.set(nums[i],i);
    }
  }
  return [-1, -1];
};
let nums = [2, 7, 11, 15];
let target = 9;
console.log(twoSum(nums, target));