
const inputA = document.querySelector('#inp1');
const inputB = document.querySelector('#inp2');
const btn = document.querySelector('#btn1');
const result = document.querySelector('#txt1');


const calculateSum = () => {
    const a = Number(inputA.value);
    const b = Number(inputB.value);
    result.textContent = "Результат суми: " + (a + b);
};


btn.addEventListener('click', calculateSum);
let button1 = document.querySelector('#btn1');
let txt = document.querySelector('#txt1');

button1.addEventListener('click', () => {
    
    let a = Number(document.querySelector('#inp1').value);
    let b = Number(document.querySelector('#inp2').value);
    
   
    let c = a + b;
    
    
    txt.innerHTML = "Результат: " + (c);
});

{
let button1 = document.querySelector('#btn1');
let txt = document.querySelector('#txt1');
}


function calculateSum() {
 
    let a = Number(document.querySelector('#inp1').value);
    let b = Number(document.querySelector('#inp2').value);
    
 
    let c = a + b;
    

    txt.innerHTML = "Результат (через Function Declaration): " + c;
}


button1.addEventListener('click', calculateSum);

const container = document.querySelector('#task2');
const addBtn = document.querySelector('#addBtn');


function addNewElement() {

    let newDiv = document.createElement('p');
    

    newDiv.textContent = "✅ Ви додали новий запис о " + new Date().toLocaleTimeString();
    
 
    newDiv.style.color = "blue";
    
 
    container.appendChild(newDiv);
}


addBtn.addEventListener('click', addNewElement);

const buttonAdd = document.querySelector('#btn2');


buttonAdd.addEventListener('click', addCircle);


function addCircle() {
    console.log("Функція addCircle викликана!");

}
function addCircle() {
 і
    let newCircle = document.createElement('div');

 
    newCircle.classList.add('circle');

 
    const container = document.querySelector('#task2');

 
    container.appendChild(newCircle);
}
function addCircle() {

    let parent = document.querySelector('#task2');
    
 
    let newCircle = document.createElement('div');
    
 
    newCircle.classList.add('circle');
    

    parent.appendChild(newCircle);
}
function addCircle() {

    let newCircle = document.createElement('div');

 
    newCircle.classList.add('circle');


    let parent = document.querySelector('#task2');
    parent.appendChild(newCircle);
}