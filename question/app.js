
// ======================================基礎編 問題======================================
// Q1 変数
let nickname = "SochaN";
let age = 28;

console.log("私のニックネームは" + nickname + "です。年齢は" + age + "です。");

// Q2 配列
let languages = ["JavaScript", "PHP", "Ruby", "Python", "Go"];

console.log(`私の好きな言語は${languages[0]}です。次は${languages[3]}を勉強してみたいです。`); 
// テンプレートリテラルで書き換える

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
// 空のオブジェクトを代入
let calc = {};

// addというメソッドを作って、無名関数を代入、出力される結果はメソッド毎の計算
calc.add = function(x, y) {
  console.log(x + y);
};
// メソッドの呼び出し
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

// Q9 帰り
function remainder(x, y) {
  
  // 処理した結果を呼び出し元に返す
  return x % y;
}

console.log('5 を 3 で割った余りは ' + remainder(5, 3) + ' です。');

// Q10
function foo() {
  let x = 1;
}
// console.log(x);
// 変数xは関数foo内のスコープで定義されているため、 関数の外からは参照することができない。

// ======================================応用編 問題======================================
console.log("=======応用編 問題=======");

// Q1 標準組み込みオブジェクト
// Math.randomはMathオブジェクトが用意する、ランダムな数値を返すメソッド*10をすることで0<=x<10
// Math.floorで小数点以下を切り捨てる→ranNumに代入
let ranNum = Math.floor(Math.random() * 10);
console.log(ranNum);

// Q2-1 コールバック関数 別の関数に引数として渡され、その関数によって呼び出される関数のこと
console.log(setTimeout ( function() {console.log("Q2-1⤵")}, 3000));
// setTimeout(実行する関数, 待機時間)
setTimeout ( function() {console.log("Hello World!")}, 3000);

// Q2-2 コールバック関数
function printName(firstName, formatter) {
  console.log(formatter(firstName));
}

const addIntro = (name) => '私の名前は' + name + 'です。';

printName("古市", addIntro);

// Q3 if
let num = 1;

if (num > 0) {
  console.log("num is greater than 0");
} else if (num < 0) {
  console.log("num is less than 0");
} else {
  console.log("num is 0");
}

// Q4 for
let numbers = [];
// pushメソッドを使用して配列numbersの末尾にiの値を追加
for (let i = 0; i < 100; i++) {
  numbers.push(i);
}
console.log(numbers);

// Q5 for × if 
let mixed = [4, '2', 5, '8', '9', 0, 1];

// mixedという配列から値を順番に取り出す(of)それをmixNumという変数に入れる
for (let mixNum of mixed) {
  // typeofは、phpでいうところのvar_dumpの方だけ見ることのできる演算子
  // console.log(typeof 5)→number console.log(typeof "5")→string
  if (typeof mixNum === "string") {
    console.log("not number");
  } else {
    // 三項演算子
    console.log(mixNum % 2 === 0 ? "even" : "odd");
  }
}
