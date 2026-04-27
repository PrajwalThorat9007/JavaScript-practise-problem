let money = 100;
let bets = 0;
let wins = 0;

while (money > 0 && money < 200) {
    bets++;

    let win = Math.floor(Math.random() * 2);

    if (win == 1) {
        money++;
        wins++;
    } else {
        money--;
    }
}

console.log("Final Money:", money);
console.log("Bets:", bets);
console.log("Wins:", wins);