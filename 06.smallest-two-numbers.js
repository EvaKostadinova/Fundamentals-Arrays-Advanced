function smallestTwoNumbers(arr) {
    let sorted = arr.sort((a, b) => a - b);

    let firstTwoNums = sorted.slice(0, 2);

    console.log(firstTwoNums.join(' '));
    
}

smallestTwoNumbers([30, 15, 50, 5]);