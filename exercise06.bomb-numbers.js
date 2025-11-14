function bombNumbers(sequence, bombInfo) {
    let bombNumber = bombInfo[0];
    let power = bombInfo[1];

    while (sequence.includes(bombNumber)) {
        let index = sequence.indexOf(bombNumber);

        // Определяме индексите на елементите, които ще премахнем
        let start = Math.max(0, index - power);
        let end = Math.min(sequence.length - 1, index + power);

        // Изтриваме всички елементи от start до end включително
        sequence.splice(start, end - start + 1);
    }

    // Накрая намираме сумата на останалите числа
    let sum = sequence.reduce((a, b) => a + b, 0);
    console.log(sum);
}

bombNumbers([1, 2, 2, 4, 2, 2, 2, 9],

[4, 2]);