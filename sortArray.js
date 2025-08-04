const myArray = [3,6,2,1,4,3,7,8,10,9,5,13,15,11,12,18,16,19,14,20];


for(let i = 0; i < myArray.length-1; i++){

    let minIndex = i;

    for(let j = i + 1; j < myArray.length; j++){

        if(myArray[j] < myArray[minIndex]){

            minIndex = j;

        }
    }

    if(minIndex !== i){

        let temp = myArray[i];
        myArray[i] = myArray[minIndex];
        myArray[minIndex] = temp;
    }
}

let sortArray = [];

for(let i = 0; i < myArray.length; i++){

    console.log(myArray[i] + " ");
}