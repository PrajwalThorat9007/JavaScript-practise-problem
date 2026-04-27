function convertTemp(choice, value) {
    switch (choice) {
        case 1: // C → F
            return (value * 9/5) + 32;

        case 2: // F → C
            return (value - 32) * 5/9;

        default:
            return "Invalid Choice";
    }
}

// Example
console.log(convertTemp(1, 25)); // C to F