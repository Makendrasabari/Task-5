let arr1 = [10, 20];
let arr2 = [30, 40];
let result = [...arr1, ...arr2, 50];
console.log(result);

let original = [1, 2, 3];
let clone = [...original];
clone.push(4);
console.log(original); // [1,2,3]
console.log(clone); // [1,2,3,4]

let obj1 = { name: "sabari", salary: 20000 };
let obj2 = { salary: 30000 };
let result1 = { ...obj1, ...obj2 };
console.log(result1);

function sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(10, 20, 30, 40));

function test(a, b, ...rest) {
    console.log(rest);
}
test(1, 2, 3, 4, 5);

let arr3 = [5, 10, 15, 20];
let [first, , , last] = arr3;
console.log(first, last);

let a = 10;
let b = 20;
[a, b] = [b, a];
console.log(a, b);

let arr4 = [1, [2, [3, [4]]]];
let [, [, [, [value]]]] = arr4;
console.log(value);

let obj = { name: "John", age: 25 };
let { name: userName, age } = obj;
console.log(userName, age);

let obj3 = { name: "John" };
let { name, age1 = 30 } = obj3;
console.log(age1);

let arr5 = [1, 2, 3, 4, 5];
arr5.push(6, 7);
console.log(arr5);

let arr6 = [1, 2, 3];
let last1 = arr6.pop();
console.log(last1);

let arr7 = [1, 2, 3];
arr7.shift();
console.log(arr7);

let arr8 = [2, 3];
arr8.unshift(1);
console.log(arr8);

let arr9 = [1, 2, 3, 4, 5, 6];
arr9.splice(2, 2);
console.log(arr9);

let salary = [1000, 2000, 3000, 4000, 5000, 6000, 7000];
let result2 = salary.slice(3, 6);
console.log(result2);

let ar1 = [1, 2, 3, 4, 5];
ar1.splice(2, 2, 10, 20);
console.log(ar1);

let ar2 = [1, [2, [3, [4]]]];
console.log(ar2.flat(Infinity));

let ar3 = [1, [2, [3, [4]]]];
console.log(ar3.flat(Infinity));

let ar4 = [1, [2, 3], [4, 5]];
console.log(ar4.flat(1));

let ar5 = [1, 2, 5];
ar5.splice(2, 0, 3, 4);
console.log(ar5);

let ar6 = [10, 20, 100, 30];
console.log(ar6.includes(100));

let ar7 = [1, 2, 3, 4, 3];
console.log(ar7.indexOf(3, 2));

let ar8 = [1, 5, 3, 5, 2];
console.log(ar8.lastIndexOf(5));

let ar9 = [10, 20, 30];
console.log(ar9.every(n => n > 0));

let ar10 = [10, 20, 60];
console.log(ar10.some(n => n > 50));

let a1 = [10, 5, 100, 1];
a1.sort((a, b) => a - b);
console.log(a1);

let a2 = [10, 5, 100, 1];
a2.sort((a, b) => b - a);
console.log(a2);

let emp = [
    { name: "A", salary: 20000 },
    { name: "B", salary: 50000 },
    { name: "C", salary: 30000 }
];
emp.sort((a, b) => a.salary - b.salary);
console.log(emp);

let a3 = [10, 5, 100, 1];
a3.reverse();

let ar18 = [10, 5, 100, 1];
ar18.sort();
console.log(ar18);

let a4 = [1, 2, 3];
a4.forEach(n => console.log(n));
console.log(a4);


let a5 = [1, 2, 3];
let result4 = a5.forEach(n => n * 2);
console.log(result4);

let a6 = [1, 2, 3];
let result5 = a6.map(n => n * 2);
console.log(result5);

let names = ["ram", "sabari"];
let result6 = names.map(n => n.toUpperCase());
console.log(result6);

let emp1 = [
    { name: "A", salary: 20000 },
    { name: "B", salary: 30000 }
];
let result7 = emp1.map(e => e.salary);
console.log(result7);

let emp2 = [
    { name: "A", salary: 200000 },
    { name: "B", salary: 500000 }
];
let result8 = emp2.filter(e => e.salary > 300000);
console.log(result8);


let a7 = [1, 2, 3, 4, 5];
let even = a7.filter(n => n % 2 == 0);
console.log(even);


let words = ["apple", "banana", "hi"];
let result9 = words.filter(w => w.length > 5);
console.log(result9);


let arr = [10, 20, 60, 40];
let result10 = arr.find(n => n > 50);
console.log(result10);

let emp3 = [
    { name: "A", salary: 150000 },
    { name: "B", salary: 300000 }
];
let result11 = emp.find(e => e.salary < 200000);
console.log(emp3);

let a8 = [10, 20, 30];
let sum1 = a8.reduce((a, b) => a + b, 0);
console.log(sum1);

let a9 = [5, 10, 3, 20];
let max = a9.reduce((a, b) => a > b ? a : b);
console.log(max);

let a10 = [1, 2, 3, 4];
let count = a10.reduce(total => total + 1, 0);
console.log(count);

let a12 = ["a", "b", "c"];

let obj4 = arr.reduce((acc, val) => {
    acc[val] = val;
    return acc;
}, {});
console.log(obj4);

let emp5 = [
    { name: "A", salary: 20000 },
    { name: "B", salary: 30000 }
];
let total = emp5.reduce((sum, e) => sum + e.salary, 0);

let a13 = [1, 2, 3];
console.log(a13.toString());

let a14 = [1, 2, 3];
console.log(a14.join(" - "));

let str = "1,2,3";
let a15 = str.split(",");
console.log(a15);

let a16 = [1, [2, 3], [4]];
console.log(a16.flat().join(","));

let str1 = "1,2,3";
let a17 = str.split(",");
console.log(a17);

let a18 = [1, [2, 3], [4]];
console.log(a18.flat().join(","));

let words1 = ["I", "love", "JavaScript"];
let sentence = words1.map(w => w).join(" ");
console.log(sentence);


let cart = [
    { product: "Shoes", price: 2000 },
    { product: "Shirt", price: 1500 }
];
let total1 = cart.reduce((sum, p) => sum + p.price, 0);
console.log(total1);

let products = [
    { name: "Pen", price: 20 },
    { name: "Bag", price: 600 },
    { name: "Bottle", price: 200 }
];
let cheap = products.filter(p => p.price < 500);
console.log(cheap);


let products1 = ["Apple", "Banana", "Orange"];
function searchProduct(text) {
    return products1.filter(p =>
        p.toLowerCase().includes(text.toLowerCase())
    );
}
console.log(searchProduct("an"));

let a19 = [1, 2, 2, 3, 4, 4];
let unique = [...new Set(a19)];
console.log(unique);

let emp7 = [
    { name: "A", salary: 20000 },
    { name: "B", salary: 60000 },
    { name: "C", salary: 15000 }
];
let result13 = emp7.reduce((acc, e) => {
    let key = e.salary > 50000 ? "High" : "Low";
    if (!acc[key]) acc[key] = [];
    acc[key].push(e);
    return acc;
}, {});
console.log(result13);








