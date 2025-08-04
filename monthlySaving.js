const payment = [1000, 2000, 2500];
const living = 5000;

let saving = 0;

const monthlySaving = (payment, living) => {

    if(!Array.isArray(payment) && typeof living !== 'number' && isNaN(living)){

        console.log("Invalid input");
        return
    }

    for (const element of payment) {

        if(element >= 3000){

            exceptTax = element - (element*0.20)
            saving += exceptTax; 

        }else{

            saving += element;
        }
        
    }

    saving -= living;

    if(saving <= 0){

        console.log("Earn more!");

    }else{

        console.log(saving);
    }


}


monthlySaving(payment, living);