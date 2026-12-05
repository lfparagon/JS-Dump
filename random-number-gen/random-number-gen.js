function Generate(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const randomNum = Generate(1, 100);

console.log("Generated:", randomNum);
