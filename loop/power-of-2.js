let n = 5;

for (let i = 0; i <= n; i++) {
    let power = 2 ** i;
    if (power > 256) break;
    console.log(power);
}