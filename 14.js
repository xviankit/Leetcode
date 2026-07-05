/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(strs) {
    let CommonPrefix="";
    for(i=0;i<strs[0].length;i++){
        char=strs[0][i];
        for(j=1;j<strs.length;j++){
            if(char!==strs[j][i])
                return CommonPrefix;
        }
        CommonPrefix+=char;
    }
    return CommonPrefix;
};

const strs = ["flower","flow","fliwht"];

console.log(longestCommonPrefix(strs));