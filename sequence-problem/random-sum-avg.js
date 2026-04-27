let sum = 0;

for (let i = 0; i < 5; i++) {
    let num = Math.floor(Math.random() * 90) + 10;
    sum += num;
}

let avg = sum / 5;

console.log("Sum:", sum);
console.log("Average:", avg);