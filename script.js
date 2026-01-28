function diffArray(arr1,arr2){
    const diffSym1 = arr1.filter(value => !arr2.includes(value));
    const diffSym2 = arr2.filter(value => !arr1.includes(value));
    
    return diffSym1.concat(diffSym2);
    
    return [
        ...arr1.filter(value => !arr2.includes(value)),
        ...arr2.filter(value => !arr1.includes(value))
    ]
}

console.log(diffArray(["pen", "book"], ["book", "pencil", "notebook"]));
console.log(diffArray(["diamond", "stick", "apple"],["stick", "emerald", "bread"]));