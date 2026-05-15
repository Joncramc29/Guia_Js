let sum = 0;

function sum1To100(sum) {
    for (let i = 1; i <= 100; i++) {
        sum += i;
    }
    return sum;
}

sum = sum1To100(sum);
console.log(sum);