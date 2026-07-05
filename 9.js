/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    let num=x;
    let result=0;
    while(num>0){
        result=(result*10)+(num%10)
        num=Math.floor(num/10);
    }
    return x===result;
};
console.log(isPalindrome(121))
console.log(isPalindrome(-121))
