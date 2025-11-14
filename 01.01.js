function firstAndLast (array) {
    let first = array[0];
    let last = array[array.length - 1];

    let firstNumber = Number(first);
    let lastNumber = Number(last);

    console.log(firstNumber + lastNumber);
    
}

firstAndLast(['20', '30', '40']);