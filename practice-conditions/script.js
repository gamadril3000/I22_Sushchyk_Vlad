// ----------------- рівень 1


let a1 = prompt("a1")
// let a2 = prompt("a2")

// завдання 1

// if (a1 % 2 === 0) {
//     console.log(`${a1} - парне`);
// } else {
//     console.log(`${a1} - непарне`);
// }

// завдання 2

// if (a1 < 0) {
//     console.log("від'ємне")
// } else if (a1 == 0) {
//     console.log("то є нуль")
// } else if (a1 > 0) {
//     console.log("додатнє")
// }

// завдання 3

// if (a1 > a2) {
//     console.log(a1)
// } else {
//     console.log(a2)
// }

// завдання 4

// if (a1 <= 12) {
//     if (a1 == 12) {
//         console.log("відмінно")
//     } else if (a1 >= 7) {
//         console.log("файно")
//     } else if (a1 >= 3) {
//         console.log("може бути")
//     } else if (a1 >= 2) {
//         console.log("початковий рівень")
//     }
// } else {
//     console.log("Оцінка має бути цілим числом від 1 до 12")
// }

// завдання 5

// if (a1 == 1 || a1 == 2 || a1 == 12) {
//     console.log("зима")
// } else if (a1 >= 2 &&  a1 <=5 ) {
//     console.log("весна")
// } else if (a1 >= 5 &&  a1 <=8 ) {
//     console.log("літо")
// } else if (a1 >= 8 &&  a1 <=11 ) {
//     console.log("осінь")
// } else {
//     console.log("вась???????")
// }

// завдання 6

// if (a1 < -10) {
//     console.log("Дуже холодно, краще залишитися вдома")
// } else if (a1 >= -10 && a1 <= 0 ) {
//     console.log("Зимова куртка, шапка й рукавиці")
// } else if (a1 > 0 && a1 <= 10 ) {
//     console.log("Демісезонна куртка")
// } else if (a1 > 10 && a1 <= 20 ) {
//     console.log("Светр або вітровка")
// } else if (a1 > 20 ){
//     console.log("Футболка")
// }


// ----------------- рівень 2

// завдання 7

// let isLeap = false

// if (a1 % 4 === 0 && a1 % 100 != 0 || a1 % 400 === 0) {
//     isLeap = true
//     console.log(`рік ${a1} високосний`)
// } else {
//     isLeap = false
//     console.log(`рік ${a1} звичайний`)
// }

// завдання 8

// let vihid = confirm("сьогодні вихідний??????????????????????????")
// let stud = confirm("nb cneти стуеднт??????????????????????????")
// let baseprice = 150
// let vihidniprice = 200


// if (a1 < 6) {
//     console.log(0)
// } else if (a1 >= 6 && a1 <= 17 || a1 > 60 && vihid && stud) {
//     console.log(vihidniprice*(1-30/100))
// } else if (a1 >= 6 && a1 <= 17 || a1 > 60 && vihid) {
//     console.log(vihidniprice*(1-30/100))
// } else if (a1 >= 6 && a1 <= 17 || a1 > 60 && stud) {
//     console.log(baseprice*(1-30/100))
// } else if (a1 >= 6 && a1 <= 17 ) {
//     console.log(baseprice*(1-30/100))
// } else if (vihid && stud) {
//     console.log(vihidniprice*(1-20/100))
// } else if (vihid) {
//     console.log(vihidniprice)
// } else if (stud) {
//     console.log(baseprice*(1-20/100))
// } else {
//     console.log(baseprice)
// }



// завдання 11
 
// if (a1.endsWith(2) || a1.endsWith(3) || a1.endsWith(4)) {
//     console.log(`У кошику: ${a1} товари`)
// } else if (a1.endsWith(1)) {
//     console.log(`У кошику: ${a1} товар`)
// } else {
//     console.log(`У кошику: ${a1} товарів`)
// }

// завдання 12

// // а) Має бути: «Робочий вік» лише для 18–60
// const age = 75;
// if (age >= 18 && age < 60) {
//   console.log('Робочий вік');
// } else {
//   console.log('неРобочий вік');  
// }
 
// // б) Має вивести панель лише для адміністратора
// let role = "user";
// if (role == "admin") {
//   console.log('Панель адміністратора');
// } else {
//     console.log('панель користувача');
// }
 
// // в) 0 товарів на складі — коректне значення
// const count = "0";
// if (count) {
//   console.log(`На складі: ${count}`);
// } else {
//   console.log('Кількість не вказано');
// }
 
// // г) Повідомлення про видалення лише для адміністратора
// const isAdmin = false;
// if (isAdmin) {
//   console.log('Доступ дозволено');
//   console.log('Усі записи видалено');
// }
// // ґ) Оцінка 95 має давати «Відмінно»
// const score = 95;
// if (score >= 90) {
//   console.log('Відмінно');
// } else if (score >= 75) {
//   console.log('Добре');
// } else if (score >= 60) {
//   console.log('Задовільно');
// }
 
// // д) Має спрацювати, якщо користувач ввів 5

// let answer = Number(prompt('Скільки буде 2 + 3?'));
// if (answer === '5') {
//     console.log('Правильно!');
// } else {
//     console.log('ну вась');

// }

