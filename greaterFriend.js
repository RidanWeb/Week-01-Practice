let friends = ["rahim", "karim kabir", "abdul", "sadsd", "heroAlom"];


let result = friends[0];

for (const fri of friends) {
    
    if(fri.length > result.length){

        result = fri;
    }
}

console.log(result);