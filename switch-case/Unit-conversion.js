let choice = 1; // change this (1–4)
let value = 10;

switch (choice) {
    case 1:
        console.log("Feet to Inch:", value * 12);
        break;

    case 2:
        console.log("Feet to Meter:", value * 0.3048);
        break;

    case 3:
        console.log("Inch to Feet:", value / 12);
        break;

    case 4:
        console.log("Meter to Feet:", value * 3.28084);
        break;

    default:
        console.log("Invalid Choice");
}