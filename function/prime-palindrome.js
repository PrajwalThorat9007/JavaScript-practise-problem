function isPrime(num) {
    if (num <= 1) return false;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i == 0) return false;
    }
    return true;
}

function getPalindrome(num) {
    let reverse = 0;

    while (num > 0) {
        let digit = num % 10;
        reverse = reverse * 10 + digit;
        num = Math.floor(num / 10);
    }

    return reverse;
}

let num = 131;

if (isPrime(num)) {
    let pal = getPalindrome(num);

    if (isPrime(pal)) {
        console.log("Palindrome is also Prime");
    } else {
        console.log("Palindrome is NOT Prime");
    }
} else {
    console.log("Number is NOT Prime");
}