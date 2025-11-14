function sorting(arr) {
    arr.sort((a, b) => a - b);
    let result = [];

    while(arr.length > 0){
        let smallestNum = arr.shift();
        let biggestNum = arr.pop();
        
        if(biggestNum){
        result.push(biggestNum);
        }
        
        result.push(smallestNum);
    }

    console.log(result.join(' '));
    

}

sorting([1, 21, 3, 52, 69, 63, 31, 2, 18, 94]);