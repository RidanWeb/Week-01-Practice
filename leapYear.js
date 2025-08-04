const year = 2010;


const isLeapYear = (year) =>{

    if(year%4===0){

        if(year%100){

            if(year%400){

                return true;
            }
            return false;
        }

        return true;
    }

    return false;
}

if(isLeapYear(year)){

    console.log("Year is leap year");
}else{

    console.log("Year is not leap year");
}