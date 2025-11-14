function searchForANumber(arr1, infoArr) {
    let [elsToTake, elsToDelete, elsToSearch]= infoArr;

    let slicedArray = arr1.splice(0, elsToTake);
    slicedArray.splice(0, elsToDelete);

    let filteredArr = slicedArray.filter(el => el === elsToSearch);
    console.log(`Number ${elsToSearch} occurs ${filteredArr.length} times.`);
    
}

searchForANumber([5, 2, 3, 4, 1, 6],

[5, 2, 3]);