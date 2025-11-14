function buildAWall(arr) {
    // Преобразуваме входа в числа
    let sections = arr.map(Number);
    let dailyConcrete = [];
    const concretePerFoot = 195;
    const targetHeight = 30;
    const costPerCubicYard = 1900;

    // Докато има поне една секция с височина под 30
    while (sections.some(h => h < targetHeight)) {
        // Брой активни екипи (тези, които още не са завършили)
        let workingCrews = 0;

        for (let i = 0; i < sections.length; i++) {
            if (sections[i] < targetHeight) {
                sections[i]++;
                workingCrews++;
            }
        }

        // Количеството бетон за деня
        dailyConcrete.push(workingCrews * concretePerFoot);
    }

    // Общата цена
    let totalPesos = dailyConcrete
        .reduce((a, b) => a + b, 0) * costPerCubicYard;

    console.log(dailyConcrete.join(', '));
    console.log(`${totalPesos} pesos`);
}

buildAWall([17, 22, 17, 19,

17]);