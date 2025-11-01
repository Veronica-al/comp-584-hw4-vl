//Exercise 1
var thisIsANewVariable = 10;
if (thisIsANewVariable === 10) {
  // code block
  console.log("The new variable equals 10")
}

//Exercise 2
let halloweenPhrase = 'Trick or Treat!';
let candyPrice = 99.99;
let buyCandy = false;

console.log(halloweenPhrase);
console.log(candyPrice);
console.log(buyCandy);

//Exercise 3
let currentScore = 95; // The currentScore variable stores the students current class score
console.log(currentScore);

//Exercise 4
console.log('100' == 100);
console.log('100' === 100);

//Exercise 5
let isWeekend = false;
let schedule;

schedule = isWeekend ? "Day Off" : "Work Day"
console.log(schedule);

//Exercise 6
let userAge = 16;

if (userAge >= 18) {
  console.log("Access Granted");
} else {
  console.log("Access Denied");
}

//Exercise 7
let hasPermission = true;
let itemCount = 3;

if ( hasPermission && itemCount < 5) {
  console.log('Ready to Process');
}

//Exercise 8
for (let i = 1; i <= 5; i++) {
  console.log("Iteration:", i);
}

//Exercise 9
for (let i = 1; i <= 9; i++) {
  if (i === 7) {
    break;
  }
  console.log("Iteration:", i);
}

//Exercise 10
let counter = 10;

do {
  console.log("Running once");
} while (counter < 0);

//Exercise 11
function calculateArea (width, height){
  return width * height;
}

let resultArea = calculateArea(5, 10);
console.log(resultArea);

//Exercise 12
let fruitList = ['Apple', 'Bannana']
fruitList.push('Grape');
fruitList.shift();
console.log(fruitList.indexOf('Bannana'));

//Exercise 13
let originalData =[1, 2, 3, 4, 5];
let clonedData = originalData.slice();
console.log(clonedData);

//Exercise 14
function Animal(species, sound) {
  this.species = species;
  this.sound = sound;
}

//Exercise 15
let dog = new Animal("Canine", "Woof");
let cat = new Animal("Feline", "Meow");
let animalArray = [dog, cat];
console.log(animalArray);