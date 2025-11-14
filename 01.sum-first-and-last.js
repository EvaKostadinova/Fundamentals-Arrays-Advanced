function firstAndLast (array) {

    array = array.map(Number);

    let first = array.shift();
    let last = array.pop();

    console.log(first + last);
    
}

firstAndLast(['20', '30', '40']);