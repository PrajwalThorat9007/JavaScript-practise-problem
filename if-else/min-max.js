let min = 1000;
let max = 0;

for (let i = 0; i < 5; i++) {
    let num = Math.floor(Math.random() * 900) + 100;
    console.log(num);

    if (num < min) {
        min = num;
    }
    if (num > max) {
        max = num;
    }
}

console.log("Min:", min);
console.log("Max:", max);