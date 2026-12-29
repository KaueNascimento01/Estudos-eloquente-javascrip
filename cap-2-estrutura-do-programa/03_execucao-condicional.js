if( 1 +  1 === 2 ) console.log("It's true"); // It's true

const theNumber = Number(process.argv[2] ?? 5);
if (!Number.isNaN(theNumber)) {
    console.log("Your number is the square root of " + theNumber * theNumber)
} else {
    console.log("Hey. Why didn't you give me a number?");
}

let num = 44

if (num < 10) {
    console.log("Small");
} else if (num < 100) {
    console.log("Medium"); // Medium
} else {
    console.log("Large");
}