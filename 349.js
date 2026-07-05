/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersection = function(nums1, nums2) {
    const set=new Set(nums1);
    const result=new Set();
    for(i=0;i<nums2.length;i++){
        if(set.has(nums2[i])){
            result.add(nums2[i]);
        }
    }
    return [...result];
};

let nums1=[1,2,2,1];
let nums2=[2,2,3];
console.log(intersection(nums1,nums2));