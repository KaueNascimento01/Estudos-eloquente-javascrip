console.log("----FOR_01----");
for (let number = 1; number <= 12; number++) {
    console.log(number);
}

console.log("----FOR_02----\n");
let result = 1;

for (let counter = 0; counter < 10; counter = counter + 1) {
    result = result * 2;
}
console.log(result); // 1024

console.log("----FOR_03----\n");
for (let current = 20;; current = current + 1) {
    if (current % 7 == 0) {
        console.log(current); // 21
        break;
    }
}

console.log("----FOR_04----");
for (let number = 0; number <= 12; number += 2) {
    console.log(number);
}
