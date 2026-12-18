function isPrime(input) {
    if (input < 2) {
        return false
    }
    for (let i = 2; i <= Math.sqrt(input); i++) {
            if (input % i === 0) {
                return false;
            }
        }
    return true;
};

function primeList(input) {
    let count = 0;
    let i = 2;
    let result = [];

    while (count < input) {
        if (isPrime(i)) {
            result.push(i);
            count++;
        }
        i++;
    }

    return result;
}

console.log(primeList(10000));