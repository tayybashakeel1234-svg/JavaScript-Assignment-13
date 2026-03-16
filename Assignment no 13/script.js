// Grocery Bill Calculator

function createItemInputs(){

let count=document.getElementById("itemCount").value
let box=document.getElementById("items")
box.innerHTML=""
for(let i=1;i<=count;i++){
box.innerHTML += `<input type="number" class="price" placeholder="Price of Item ${i}">`
}
}

function calculateBill(){
let prices=document.querySelectorAll(".price")
let total=0
prices.forEach(p=>{
total += Number(p.value)
})

if(total > 5000){
total = total - (total * 0.10)
}

document.getElementById("billOutput").innerText =
"Final Bill = " + total

}


// Student Result System

function createMarks(){
let box=document.getElementById("marksBox")
box.innerHTML=""
for(let i=1;i<=5;i++){
box.innerHTML += `<input type="number" class="marks" placeholder="Subject ${i} Marks">`
}
}


function calculateGrade(avg){
if(avg >= 80) return "A"
else if(avg >= 60) return "B"
else if(avg >= 40) return "C"
else return "Fail"
}

function calculateResult(){
let name=document.getElementById("studentName").value
let marks=document.querySelectorAll(".marks")
let total=0
marks.forEach(m=>{
total += Number(m.value)
})

let avg = total/5
let grade = calculateGrade(avg)
document.getElementById("resultOutput").innerText =
`Name: ${name} | Total: ${total} | Average: ${avg} | Grade: ${grade}`
}



// ATM Withdrawal System

let balance = 10000
let attempts = 3
function withdrawMoney(){
if(attempts <= 0){
document.getElementById("atmOutput").innerText =
"No attempts left"
return
}

let amount = Number(document.getElementById("withdrawAmount").value)
for(let i=attempts; i>attempts-1; i--){
if(amount > balance){
document.getElementById("atmOutput").innerText =
"Insufficient Balance"
}else{

balance -= amount

document.getElementById("atmOutput").innerText =
"Remaining Balance = " + balance
}
attempts--
}
}

// Restaurant Order System

function calculateOrder(){

let item=document.getElementById("foodItem").value
let qty=document.getElementById("quantity").value

let burger = 500
let pizza = 1200
let drink = 200
let price = 0

if(item === "burger") price = burger
else if(item === "pizza") price = pizza
else if(item === "drink") price = drink

let total = price * qty
if(total > 2000){
total = total - (total * 0.15)
}

document.getElementById("orderOutput").innerText =
"Final Bill = " + total
}


// Employee Salary Calculator

let employeeCount = 0

function calculateSalary(){

let name = document.getElementById("empName").value
let hours = document.getElementById("hours").value

let rate = 500
let salary

if(hours > 40){
let overtime = hours - 40
salary = (40 * rate) + (overtime * rate * 1.5)
}else{
salary = hours * rate
}

employeeCount++

document.getElementById("salaryOutput").innerText +=
`Employee ${employeeCount}: ${name} Salary = ${salary}\n`

if(employeeCount >= 3){

document.getElementById("salaryOutput").innerText +=
"\nAll 3 Employees Calculated"
}
}