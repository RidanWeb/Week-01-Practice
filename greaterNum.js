let nums = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10, 12, 15, 12];


let lrgNum = nums[0];


for (const element of nums) {
    
    if(element > lrgNum){

        lrgNum = element;
    }
}

console.log(lrgNum);
