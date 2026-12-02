console.log("завдання 1")

{for (let i = 0; i < 11; i++) {
  console.log(i)
}}

console.log("завдання 2")

{let i = 10;
    while (i >= 1) {
        console.log(i);
        i--;
        if (i == 0) {
            console.log("start");
            break;
        }
}}

console.log("завдання 3")

{for (let i = 2; i < 21; i += 2) {
  console.log(i)
}}

console.log("завдання 4")

{let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
    console.log(sum)
    if (sum == 55) {
        console.log("hit 55");
        break;
    }
}
}

console.log("завдання 5")


{for (let i = 1; i <= 10; i++) {
    console.log(`${i} * 5 = ${i * 5}`); 
}}
 

console.log("завдання 6")

{let world = "JavaScript"
for (let i of world) {
    console.log(i)
    i++
}

}
 