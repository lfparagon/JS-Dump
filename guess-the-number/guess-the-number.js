let number = Math.floor(Math.random() * 100) + 1;
let guess;
let attempts = 0;

while (guess !== number) {
    guess = Number(prompt("Guess a number between 1 and 100:"));
    attempts++;

    if (guess < number) {
        alert("Too low! Try again.");
    } else if (guess > number) {
        alert("Too high! Try again.");
    } else {
        alert("Correct! You guessed it in " + attempts + " attempts!");
    }
}
