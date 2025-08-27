
// Task 1
function addNumbers(a, b) {
  return a + b;
}

const results = addNumbers(5, 7);
console.log(results);

// Task 2
function calculateArea(width, height) {
  return width * height;
}

const rectangleWidth = 5;
const rectangleHeight = 10;
const area = calculateArea(rectangleWidth, rectangleHeight);
console.log(`The area of the rectangle is: ${area}`);

// Task 3
function greet(name) {
  console.log(`Hello, ${name}!`);
}

const personName = 'Emmanuel'
greet('Alice');
greet(personName);

// Task 4
const numbers = [1, 2, 3, 4, 5];

function doubleArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    arr[i] *= 2;
  }
}

doubleArray(numbers);
console.log(numbers);


// Task 5

function sumNumbers(a, b) {
    return a + b;
  }
  
  const num1 = 5;
  const num2 = 2;
  const result = sumNumbers(num1, num2);
  console.log(result);

// Task 6

function multiply(a, b) {
    return a * b;
  }
  
  const resu = multiply(5, 2);
  console.log(resu);

//  Task 7
const students = [
    { name: 'Alice', age: 20 },
    { name: 'Bob', age: 22 },
    { name: 'Charlie', age: 18 },
  ];
  
students.forEach(student => {
  console.log(`${student.name} : ${student.age}`);
});

// Task 8
  function calculateAverageAge(studentList) {
    let totalAge = 0;
  
    for (let i = 0; i < students.length; i++) {
      totalAge += students[i].age;
    }
  
    return totalAge / students.length;
  }
  
  const averageAge = calculateAverageAge(students);
  console.log(averageAge);

  