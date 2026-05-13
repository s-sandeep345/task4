
// Task 1 — Basic Function

function welcomeUser(name) {
  console.log("Welcome " + name);
}
welcomeUser("Sandeep");

//output: Welcome Sandeep


// Task 2 — Parameter + Return

function squareNumber(num) {
  return num * num;
}
console.log( squareNumber(5));

//output: Square: 25


// Task 3 — Object Function

let employee = {
  name: "Sandeep",
  salary: 50000
};

function employeeBonus(bonus) {
  let totalSalary = employee.salary + bonus;
  console.log(employee.name);
  console.log(totalSalary);
}
employeeBonus(5000);

//output:
// Sandeep
// 55000


// Task 4 — Scope Checking

function test(){

    var a = 10;

    if(true){

        let b = 20;
        const c = 30;

        console.log(a);
        console.log(b);
        console.log(c);
    }

}

test();
/*
console.log(a); // Error
console.log(b); // Error
console.log(c); // Error
*/

//output:
// 10
// 20
// 30


// Task 5 — Arrow Function

const add = (a, b) => {
  console.log(a + b);
};
add(10, 15);

//output: 25



// Task 6 — Callback Function

function multiply(a, b) {
  return a * b;
}

function calculator(callback, a, b) {
  console.log( callback(a, b));
}
calculator(multiply, 4, 8);

//output: 32



// Task 7 — Generator Function

function* offers() {
  yield "50% OFF";
  yield "Free Delivery";
  yield "Cashback";
}

let offer = offers();
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);

//output:
// 50% OFF
// Free Delivery
// Cashback



// Task 8 — Default Parameter

function student(name, course = "JavaScript") {
  console.log(name);
  console.log( course);
}
student("Sandeep");

//output:
// Sandeep
// JavaScript



// Task 9 — Currying

function multi(a) {
  return function(b) {
    return function(c) {
      return a * b * c;
    };
  };
}
console.log("Currying:", multi(4)(5)(7));

//output: Currying: 140


// Task 10 — Spread (Array)

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let mergedArray = [...arr1, ...arr2];
console.log(mergedArray);

//output: [1, 2, 3, 4, 5, 6]



// Task 11 — Object Spread

let obj1 = { name: "Sandeep" };
let obj2 = { role: "Developer" };

let mergedObject = { ...obj1, ...obj2 };
console.log(mergedObject);

//output: { name: 'Sandeep', role: 'Developer' }



// Task 12 — Rest Operator

function numbers(...num) {
  console.log( num);

  let sum = 0;
  for (let i of num) {
    sum = sum + i;
  }

  console.log(sum);
}
numbers(1, 2, 3, 4);

//output:
// [1, 2, 3, 4]
// 10



// 🔥 Mini Project — Student Management System

let students = [];



function addStudent(name, marks) {
  let student = { name, marks };
  students = [...students, student];
}


function printStudent(student) {
  console.log(student.name + " : " + student.marks);
}


function printStudents(callback) {
  students.forEach(callback);
}


function calculateTotal() {
  let total = students.reduce((sum, s) => sum + s.marks, 0);
  console.log("Total Marks:", total);
}


function addBonus(bonus, ...names) {
  students = students.map(s => {
    if (names.includes(s.name)) {
      return { ...s, marks: s.marks + bonus };
    }
    return s;
  });
}


addStudent("Sandeep", 80);
addStudent("Ravi", 70);
addStudent("Teja", 60);

console.log("\nStudents List:");
printStudents(printStudent);

calculateTotal();

addBonus(5, "Sandeep", "Teja");

console.log("\nAfter Bonus:");
printStudents(printStudent);

calculateTotal();

/*
Output:
Students List:
Sandeep : 80    
Ravi : 70
Teja : 60   
Total Marks: 210
After Bonus:
Sandeep : 85
Ravi : 70
Teja : 65
Total Marks: 220
*/