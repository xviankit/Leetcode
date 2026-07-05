/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function(s) {
    const roman={
        "I":1,
        "V":5,
        "X":10,
        "L":50,
        "C":100,
        "D":500,
        "M":1000
    }
    result=roman[s[s.length-1]];
    for(i=0;i<s.length-1;i++){
        let n1=roman[s[i]];
        let n2=roman[s[i+1]];
        if(n2>n1){
            result-=n1;
        }else{
            result+=n1;
        }
    }
    return result;
};
console.log(romanToInt('MCMXCIV'))