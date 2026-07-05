/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    let k=0;
    for(i=0;i<nums.length;i++){
        if(nums[i]!==nums[i+1]){
            nums[k++]=nums[i];
        }
    }
    return k;
};

nums=[0,0,0,1,1,2,3,3,4,4];
console.log(removeDuplicates(nums))