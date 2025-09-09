///// Начало обучения на learnJavaScript

///// Вызвать Alert

// alert("Я JavaScript");

// ПЕРЕМЕННЫЕ

// let name = "John";
// alert(name);
// console.log(name);

// Объявите две переменные: admin и name.
// Запишите строку "Джон" в переменную name.
// Скопируйте значение из переменной name в admin.
// Выведите на экран значение admin, используя функцию alert (должна показать «Джон»).
// let admin;
// let name = "John";
// admin = name;
// alert(admin);

// Создайте переменную для названия нашей планеты. Как бы вы её назвали?
// Создайте переменную для хранения имени текущего посетителя сайта. Как бы вы назвали такую переменную?
// let = ourPlanet;
// let = currentUser;

// ТИПЫ ДАННЫХ
// NaN означает вычислительную ошибку.Это результат неправильной или неопределённой математической операции, например:
// let a = "Текст" * 9;
// alert(a);
// // Значение NaN «прилипчиво». Любая математическая операция с NaN возвращает NaN:
// let b = " " * 5;
// alert(b);
//Обычно null используется для присвоения переменной «пустого» или «неизвестного» значения, а undefined – для проверок, была ли переменная назначена.
// let day = null; // значение переменной еще не придумали
// let month;
// console.log(month); // выйдет Undefined потому что значение переменной не объявленно

// Что выведет этот скрипт?
// let name = "Ilya";
// alert( `hello ${1}` ); // ? // hello 1
// alert( `hello ${"name"}` ); // ? // hello name
// alert( `hello ${name}` ); // ?  // hello Ilya

// let age = prompt("Сколько вам лет?" , 100);
// console.log(`Тебе ${age} лет`);

// let year = confirm("Какой сейчас год");
// console.log(year);
// if (year === true) {
// 	console.log("Wow");
// }else {
// 	console.log ("wiw")
// }

// let ourName = prompt("Напишите свое имя", "Иван");
// console.log(ourName);

// ПРЕОБРАЗОВАНИЯ ТИПОВ

// let numbe = 25;
// console.log(typeof numbe);
// numbe = Boolean(numbe);
// console.log(typeof numbe);
// let num = "6" * "5";
// console.log(typeof num);
// let fo = "123";
// console.log(fo);
// let hop = Number(fo);
// console.log(fo);
// console.log(hop);
// console.log(fo);
// //Если строка не может быть явно приведена к числу, то результатом преобразования будет NaN. Например:
// let p = Number("Какой то текст")
// console.log(p);

// undefined	NaN
// null	0
// true / false	1 / 0
// string	Пробельные символы (пробелы, знаки табуляции \t, знаки новой строки \n и т. п.) по краям обрезаются. Далее, если остаётся пустая строка, то получаем 0, иначе из непустой строки «считывается» число. При ошибке результат NaN.
// let und = undefined;
// und = Number(und);
// console.log(und);

// let wow = null;
// wow = Number(wow);
// console.log(wow);

// let h = ' ';
// h = Number(h);
// console.log(h);

// console.log(Boolean(1));
// console.log(Boolean(0));
// console.log(Boolean(" "));

// let counter = 5;
// counter = 2 * counter;
// console.log(counter);
// counter++;
// console.log(counter);

// let a = 1, b = 1;

// let c = ++a; // ?   c = 2 ; a = 2
// let d = b++; // ?		d = 1 ; b = 2
// console.log(a, b, c, d);

// let g = 2;

// let x = 1 + (g *= 2); // x = 5;
// console.log(x);

// console.log("" + 1 + 0); // 10
// console.log("" - 1 + 0)  // -1);
// console.log(true + false) // 1);
// console.log(6 / "3")  // 2);
// console.log("2" * "3") // 6);
// console.log(4 + 5 + "px") // 9px);
// console.log("$" + 4 + 5)  // $45);
// console.log("4" - 2)   // 2);
// console.log("4px" - 2)  // NaN);
// console.log("  -9  " + 5) // -9 5);
// console.log("  -9  " - 5)  // -14);
// console.log(null + 1)  // 1);
// console.log(undefined + 1); //NaN
// console.log(" \t \n" - 2)  // -2);


// Он работает неправильно. Код в примере выводит 12 (для значения полей по умолчанию).

// В чём ошибка? Исправьте её. Результат должен быть 3.

// let a = +prompt("Первое число?", 1);
// let b = +prompt("Второе число?", 2);

// alert(a + b); // 12


// let a = 0;
// alert(Boolean(a));
// let b = "0";
// alert(Boolean(b));
// alert(a == b);

// let m = 0;
// m = Boolean(m);
// console.log(m);
// let j = "0";
// j = Boolean(j);
// console.log(j);
// console.log(m == j);

// alert( 0 === false );

// Каким будет результат этих выражений?

// console.log(5 > 4)
// // true);
// console.log("ананас" > "яблоко");
// // false
// console.log("2" > "12");
// // true
// console.log(undefined == null);
// // true
// console.log(undefined === null);
// // false
// console.log(null == "\n0\n");
// // false
// console.log(null === +"\n0\n");
// // false


// const year = 2025;
// const message = year === 2025
// 	? "Известный год"
// 	: year === 2011
// 		? "Мы в будущем"
// 		: "Опачки"
// console.log(message);

// const age = 25;
// const myPanter = false;
// if (age < 10 || myPanter) {
// 	console.log("Проходите");
// } else if (age < 10 || myPanter) {
// 	console.log("Нельзя");
// } else {
// 	console.log("fuck!!!");
// }

// const result = "" || false || null || undefined || 0 || "Привет" || "Пока"
// console.log(result);


// console.log(Boolean(null));
// console.log(Boolean(undefined));



// Оператор ИЛИ ||

// console.log(false || false); // false
// console.log(true || true); // true
// console.log(false || true); // true
// console.log(true || false); // true

// 																																												//ОПЕРАТОР И &


// console.log(false && false); // false
// console.log(true && true); // true
// console.log(false && true); // false
// console.log(true && false); // false
//                                                                                               //  ОПЕРАТОР НЕ !

// console.log(!true); //false
// console.log(!false); //true

// let a = 0;
// let b = 502;
// console.log(a ?? b);
// console.log(a || b);

// const num = +prompt("Угадайте цифру");

// switch (num) {
// 	case 0: { 
// 		console.log("Угадали");
// 		break;
// 	}
// 	case 18: { 
// 		console.log("Близко");
// 		break;
// 	}
// 	case 100: { 
// 		console.log("Очень далеко");
// 		break;
// 	}
// 	default: { 
// 		console.log("Вы не угадали");
// 	}	

// }

// const point = 250;

// switch (true) {
// 	case point > 252: { 
// 		console.log("Перебор");
// 		break;
// 	}
// 	case point === 250: { 
// 		console.log("В яблочко");
// 		break;
// 	}
// 	default: { 
// 		console.log("Fuck");

// 	}
// }

// let hreg = 5;

// while (hreg < 10) {
// 	console.log(hreg);
// 	hreg++;
// }

// let count = 1;

// console.log("Цикл сейчас начнется");


// while (count < 10) {
// 	console.log(count);

// 	if (count % 5 === 0) { 
// 		console.log("Конец");
// 		break
// 	}
// 	++count;
// }

// const title = prompt("Какое официальное название JavaScript?");
// if (title === "ECMAScript") {
// 	console.log("Верно");
// } else { 
// 	console.log("Вы не занете");
// }

// const number = +prompt("Введите число");
// if (number > 0) {
// 	alert(1);
// } else if (number < 0) {
// 	alert(-1);
// } else { 
// 	alert(0);
// }

// // let result;

// // if (a + b < 4) {
// //   result = 'Мало';
// // } else {
// //   result = 'Много';
// // }
// const z = prompt("Число");
// const x = prompt("Число");
// let result = z + x < 4 ? alert("Мало") : alert("Много");


// let message;

// // if (login == 'Сотрудник') {
// //   message = 'Привет';
// // } else if (login == 'Директор') {
// //   message = 'Здравствуйте';
// // } else if (login == '') {
// //   message = 'Нет логина';
// // } else {
// //   message = '';
// // }
// let login = prompt("Введите логин");
// message = login == "Сотрудник" ? alert("Привет") :
// 	login == "Директор" ? alert("Здравствуйте") :
// 		login == "" ? alert("Нет логина") : alert("");

// let man = false;
// man ||= "Известность";
// console.log(man);
// console.log(typeof man);

// let a = 1;
// a = !!1;
// alert(typeof (a))
// alert(a)


// let b = 2;
// b = !2;
// alert(typeof(b))
// alert(b)


// let c = 0;
// let f = 40;
// alert(c ||= f)
// // alert(c || f)
// // alert (c && f)



function age1() {
	let age = prompt("Какой диапазон")
	if (age >= 18 && age <= 90) {
		alert("Вы угадали диапазон")
	} else {
		alert("Мимо")
	}
}
// age1()



function age2() {
	let age = prompt("Какой диапазон")
	if (age >= !18 && age <= !90) {
		alert("Вы угадали диапазон")
	} else {
		alert("Мимо")
	}
}
// age2()

function pass() {
	let login = prompt("Кто там?")
	if (login === "Admin") {
		let pass = prompt("Введите пароль")
		if (pass === "Я главный") {
			alert("Здравствуйте")
		} else if (pass === null || pass === "") {
			alert("Отменено")
		} else {
			alert("Неверный пароль")
		}
	} else if (login === null || login === "") {
		alert("Отменено")
	} else {
		alert("Неверный пользователь")
	}


}
// pass()


// let a = -1
// let b = 2
// alert(a || b);
// alert(a && b);

// let value = NaN;

// value &&= 10;   // &= если значение a = true
// value ||= 20;   // || если значение a = false \\ 20
// value &&= 30;   // 30
// value ||= 40;  // 30

// alert(value);
// Отлично! Вот задачка для тебя: напиши программу, которая проверяет, можно ли открыть сундук. Чтобы открыть сундук, нужно выполнить все три условия: у тебя есть ключ (true/false), у тебя достаточно золота (число больше 100) и ты получил разрешение от стражника (true/false). Используй логические операторы, чтобы вывести сообщение: "Сундук открыт" или "Невозможно открыть сундук". Удачи!
function openChes() {

	let thereKey = true
	let howMuchGold = 90
	let permissionTheGuard = true
	if (thereKey === true && howMuchGold > 100 & permissionTheGuard) {
		alert("Сундук открыт")
	} else {
		alert("Невозможно открыть сундук")
	}
}
// openChes()

// Отлично! Вот тебе задача: напиши функцию, которая принимает два булевых значения — наличие ключа у пользователя и его уровень опыта. Используй логические операторы, чтобы определить, может ли пользователь открыть секретный раздел сайта. Условие: раздел откроется, если у пользователя есть ключ ИЛИ он обладает высоким уровнем опыта (например, больше 100). Попробуй реализовать это — я уверен, ты справишься!

function openSecretSectionWebsite() {
	let experienceLevel = 150
	let thereKey = true
	if (experienceLevel === 150 || thereKey === true) {
		alert("Раздел открыт")
	} else {
		alert("Доступ запрещен")
	}
}
// openSecretSectionWebsite()

function evenNumber() {
	let num = 152
	if (num > 0 && num % 2 == 0) {
		alert("EVEN")
	} else {
		alert("NOEVEN")
	}
}
// evenNumber()
function passport() {
	let age = 15
	const hasPassport = true
	if (age > 18 || hasPassport === true) {
		alert("Проходите")
	} else {
		alert("Нельзя")
	}
}
// passport()

// let num1 = 10,
//     num2 = 20,
//     result;

// result ??= num1 ?? num2;

// console.log(result);
// КАЛЬКУЛЯТОР
// let operator = document.getElementById('operator')
// function calc() {
// 	let num1 = Number(document.getElementById('count1').value)
// 	let num2 = Number(document.getElementById('count2').value)
// 	let result
// 	// if (operator === "+") {
// 	// 	result = num1 + num2
// 	// 	console.log(`${num1} + ${num2} = ${num1 + num2}`);
// 	if (operator === "+") {
// 		result = num1 + num2
// 		console.log(`${num1} + ${num2} = ${num1 + num2}`);
// 	} else if (num2 == 0 && operator === "/") {
// 		alert('На ноль делить нельзя')
// 		result = "На ноль делить нельзя"
// 	}
// 	document.getElementById("result").innerHTML = "Ответ: " + result;
// }
// calc()

//ЦИКЛЫ
// let num = +prompt("Введите сумму депозита")
// let depositTime = +prompt("Введите срок депозитиа")
// const percent = 15
// const total = 15000
// let count = 0

// while (count < depositTime) {
// 	num = num + num * (percent / 100)
// 	alert(num)
// 	count++
// }
// console.log(num, count);


//ИГРА МОРСКОЙ БОЙ
const positionFirstShip = [1, 2, 3] // Позиция корабля
const positionSecondShip = [6, 7, 8]
const positionThirdShip = [15, 16, 17]
let hits1 = 0
let hits2 = 0
let hits3 = 0
let attempt // Попытка выстрела
let hits = 0// Попадания
let isSunk = false // затонул


while (isSunk === false) {
	attempt = +prompt("Выберете диапазон от 1 - 18 для выстрела по кораблю")
	if (attempt === positionFirstShip[0] || attempt === positionFirstShip[1] || attempt === positionFirstShip[2]) {
		alert("Попал")
		hits1++
		if (hits1 === 3) {
			alert("Корабль уничтожен")
		}
		hits++
		if (hits === 9) {
			alert("Все корабли уничтожены")
			isSunk = true
		}
	} else if (attempt === positionSecondShip[0] || attempt === positionSecondShip[1] || attempt === positionSecondShip[2]) {
		alert("Попал")
		hits2++
		if (hits2 === 3) {
			alert("Корабль уничтожен")
		}
		hits++
		if (hits === 9) {
			alert("Все корабли уничтожены")
			isSunk = true
		}
	} else if (attempt === positionThirdShip[0] || attempt === positionThirdShip[1] || attempt === positionThirdShip[2]) {
		alert("Попал")
		hits3++
		if (hits3 === 3) {
			alert("Корабль уничтожен")
		}
		hits++
		if (hits === 9) {
			alert("Все корабли уничтожены")
			isSunk = true
		}
	} else {
		alert("Промах")
	}
}
