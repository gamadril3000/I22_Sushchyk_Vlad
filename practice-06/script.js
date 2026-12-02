console.log("ex 1")

{let colors = ["white", "blue", "yellow", "black", "pink"]
console.log(colors, colors[0], colors[2], colors.at(-1), colors.length)}

console.log("ex 2")

{let numbers = [10, 20, 30, 40, 50];

numbers[0] = 100
numbers[2] = 300

console.log(numbers)}

console.log("ex 3")

{let fruits = ["Apple", "Banana", "Orange"];

fruits.unshift("Mango")    
fruits.push("Kiwi")
console.log(fruits)

fruits.shift()
fruits.pop()

console.log(fruits)}

console.log("ex 4")

{let numbers = [5, 10, 15, 20, 25];

for (let num of numbers) {
    console.log(num)
    if (num === 25) {
        console.log(`Сума: ${numbers[0] + numbers[1] + numbers[2] + numbers[3] + numbers[4]}`)
    }
}}

console.log("ex 5")

{let student = {
    name: "asd",
    surname: "das",
    age: 6,
    group: "12",
    isStudent: false
}

console.log(student)
console.log(student.name)
console.log(student.surname)
console.log(student.age)
console.log(student.group)
console.log(student.isStudent)
}

console.log("ex 6")

{let phone = {
    brand: "Apple",
    model: "iPhone 15",
    price: 30000
}
phone.model = "iPhone 16"
phone.price = 35000
phone.color = "Black"
phone.memory = 256
delete phone.price

console.log(phone)
}

console.log("ex 7")

{
let products = [
    { name: "Laptop", price: 25000 },
    { name: "Phone", price: 15000 },
    { name: "Monitor", price: 8000 }
];

for (let i of products) {
    console.log(`${i.name} - ${i.price}`)
    
}
}