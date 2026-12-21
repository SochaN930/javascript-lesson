
// ======================================基礎編 問題======================================
// Q1 変数
let nickname = "SochaN";
let age = 28;

console.log("私のニックネームは" + nickname + "です。年齢は" + age + "です。");

// Q2 配列
let languages = ["JavaScript", "PHP", "Ruby", "Python", "Go"];

console.log("私の好きな言語は" + languages[0] + "です。次は" + languages[3] + "を勉強してみたいです。"); 

// Q3 オブジェクト
let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
  // Q7追記
  birthday: '2000-09-27',
  sayHello: function() {console.log('Hello!');}  
  // Q7 ここまで
};

console.log(user.age);

// Q4 配列 × オブジェクト
let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];

console.log(playerList[1].favorites[1]);

// Q5 四則演算
let averageAge = (playerList[0].age + playerList[1].age + playerList[2].age) / 3;

console.log(averageAge);

// Q6 関数
function sayHello() {
  console.log("Hello");    
}
sayHello();

let sayWorld = function() {
  console.log("World");
}
sayWorld();

// Q7 メソッド
user.sayHello();

// Q8 引数
let calc = {};

calc.add = function(x, y) {
  console.log(x + y);
};
calc.add(3, 4);

calc.subtract = function(x, y) {
  console.log(x - y);
};
calc.subtract(12, 2);

calc.multiply = function(x, y) {
  console.log(x * y);
};
calc.multiply(7, 7);

calc.devide = function(x, y) {
  console.log(x / y);
};
calc.devide(15, 3);

// Q9 
function remainder(x, y) {
  return x % y;
}

console.log('5 を 3 で割った余りは ' + remainder(5, 3) + ' です。');

// Q10
function foo() {
  let x = 1;
}
// console.log(x);
// 変数xはfoo関数内のスコープで定義されているため、 関数の外からは参照することができない。

