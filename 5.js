/**
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    for(i=s.length;i>1;i--){
        for(j=0;j<=s.length-i;j++){
            let subStr=s.slice(j,i+j)
            if(subStr===subStr.split('').reverse().join(''))
                return subStr;
        }
    }
    return s[0];
};

str="abadefgegfifge";

console.log(longestPalindrome(str))