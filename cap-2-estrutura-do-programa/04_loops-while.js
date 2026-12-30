console.log("------START------")
console.log(0);
console.log(2);
console.log(4);
console.log(6);
console.log(8);
console.log(10);
console.log(12);
console.log("------END------\n")

console.log("------START-SUM------")
let number = 0;

while (number <= 12){
    console.log(number)
    number = number + 2;
}

console.log("------END------\n")

console.log("------START-EXPONENTIATION------")
let result = 1;
let counter = 0;

while (counter < 10){
    result = result * 2;
    counter = counter + 1;
}
console.log(result) // 1024
console.log("------END------\n")

console.log("------START-DO-WHILE------")
let point = 0;

do {
    point ++;
    console.log(point)
}
while (point < 10){
}
console.log("------END------")
