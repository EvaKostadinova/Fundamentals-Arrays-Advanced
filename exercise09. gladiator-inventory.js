function gladiatorInventory(input) {
    // Първият елемент съдържа първоначалния инвентар
    let inventory = input.shift().split(' ');

    for (let line of input) {
        let [command, item] = line.split(' ');

        if (command === 'Buy') {
            if (!inventory.includes(item)) {
                inventory.push(item);
            }
        } 
        else if (command === 'Trash') {
            if (inventory.includes(item)) {
                let index = inventory.indexOf(item);
                inventory.splice(index, 1);
            }
        } 
        else if (command === 'Repair') {
            if (inventory.includes(item)) {
                let index = inventory.indexOf(item);
                inventory.splice(index, 1);
                inventory.push(item);
            }
        } 
        else if (command === 'Upgrade') {
            let [equipment, upgrade] = item.split('-');
            if (inventory.includes(equipment)) {
                let index = inventory.indexOf(equipment);
                inventory.splice(index + 1, 0, `${equipment}:${upgrade}`);
            }
        }
    }

    console.log(inventory.join(' '));
}

gladiatorInventory(['SWORD Shield Spear',

'Buy Bag',

'Trash Shield',

'Repair Spear',

'Upgrade SWORD-Steel']);