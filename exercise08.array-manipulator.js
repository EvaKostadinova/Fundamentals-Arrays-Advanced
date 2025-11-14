function arrayManipulation(arrNums, arrCommands) {
    for(let command of arrCommands){
        let tokens = command.split(' ');

        let action = tokens.shift();

        if(action === 'add'){
            let index = Number(tokens.shift());
            let element = Number(tokens.shift());

            arrNums.splice(index, 0, element);

        } else if (action === 'addMany'){
            let index = Number(tokens.shift());
            let elements = tokens.map(Number);

            arrNums.splice(index, 0, ...elements);

        } else if (action === 'contains'){
            let element = Number(tokens.shift());
            let index = arrNums.indexOf(element);

            console.log(index);

        } else if (action === 'remove'){
            let index = Number(tokens.shift());
            arrNums.splice(index, 1);

        } else if (action === 'shift'){
            let rotations = Number(tokens.shift());

            for(let rotation = 1; rotation <= rotations; rotation++){
                let firstEl = arrNums.shift();
                arrNums.push(firstEl);
            }

        } else if (action === 'sumPairs'){
            let sums = [];

            for(let i = 0; i < arrNums.length; i += 2){
                let num1 = Number(arrNums[i]);
                let num2 = Number(arrNums[i + 1]);
                
                if(num2){
                    sums.push(num1 + num2);
                } else {
                    sums.push(num1);
                }
            }

            arrNums = sums;

        } else if (action === 'print'){ 
            console.log((`[ ${arrNums.join(', ')} ]`));
        
        }
    }

}

arrayManipulation([1, 2, 4, 5, 6, 7],

['add 1 8', 'contains 1', 'contains 3', 'print']);