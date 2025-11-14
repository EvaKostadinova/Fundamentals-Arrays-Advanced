function kNumbers(input) {
    let k = input.shift();

    let firstKNumbers = input.slice(0, k);
    let lastKNumbres = input.slice(input.length - k);

    console.log(firstKNumbers.join(' '));
    console.log(lastKNumbres.join(' '));
    

}

kNumbers([2,

7, 8, 9]);