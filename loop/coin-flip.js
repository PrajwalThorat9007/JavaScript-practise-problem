let head = 0, tail = 0;

while (head < 11 && tail < 11) {
    let flip = Math.floor(Math.random() * 2);

    if (flip == 0) head++;
    else tail++;
}

console.log("Heads:", head, "Tails:", tail);