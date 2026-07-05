/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function(nums1, nums2) {
    const map=new Map();
    for(num of nums1){
        map.set(num,(map.get(num)||0)+1)
    }
    const result=[];
    for(num of nums2){
        if(map.get(num)>0){
            result.push(num);
            map.set(num,map.get(num)-1);
        }
    }
    return result;
};
let nums1=[1,2,2,1];
let nums2=[2,2,3];
console.log(intersect(nums1,nums2));
