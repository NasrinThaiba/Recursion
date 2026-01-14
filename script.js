//Fibonacci sequence

//loop
function fibonArray(n) {
    
    if(n <= 0) {
        return [];
    }

    let result = [];

    for(let i = 0; i < n; i++){
        if( i === 0) {
            result.push(0)
        } else if( i === 1) {
            result.push(1)
        } else {
           result.push(result[i-1] + result[i-2])
        }

        console.log("This was printed Iteratively")
       
    }
    return result;
}

console.log(fibonArray(8));


//recursion

function fibonArrayRecursion(n){
    console.log("This was printed recursively");

    if(n <= 0) return [];
    if(n === 1) return [0];

   let Array = fibonArrayRecursion(n-1);

   if(Array.length  === 1){  //this runs when n=2
    Array.push(1)

   } else{
    Array.push(Array[Array.length - 1] + Array[Array.length - 2])  

   }

    return Array;
    
}

console.log(fibonArrayRecursion(8));


//mergesort

function mergesort(arr) {
    if(arr.length <= 1) {
        return arr;
    }
    
    const mid = Math.floor(arr.length / 2);
    const left = mergesort(arr.slice(0, mid));
    const right = mergesort(arr.slice(mid));

    return merge(left, right);
}

function merge(left, right) {
    let result = [];
    let i = 0;
    let j = 0;

    while(i < left.length && j < right.length){
        if(left[i] < right[j]) {
            result.push(left[i]);
            i++;
        } else{
            result.push(right[j]);
            j++;
        }
    }
    return result.concat(left.slice(i)).concat(right.slice(j))
}

console.log(mergesort([]));
console.log(mergesort([73]));
console.log(mergesort([1, 2, 3, 4, 5]));
console.log(mergesort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergesort([105, 79, 100, 110]));
