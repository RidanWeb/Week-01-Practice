let numbers = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10, 12, 15, 12];

let resultArray = [];

for (const element of numbers) {

    if(!resultArray.includes(element)){

        resultArray.push(element);
    }
    
}


for (const element of resultArray) {

    console.log(element);
    
}