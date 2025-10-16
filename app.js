let car = document.querySelector('.car img');

let wheels = document.querySelectorAll('.wheels img');


let startBtn = document.getElementById('btn1');


let brakeBtn = document.getElementById('btn2'); 

let carBox = document.querySelector('.car');
let wheelsBox = document.querySelector('.wheels');
let carLeft = 50;
let move;

startBtn.addEventListener("click", function () {

  clearInterval(move);

  for (let i = 0; i < wheels.length; i++) {
    wheels[i].classList.add("spin");
  }

  move = setInterval(() => {
    carLeft += 5;
    carBox.style.left = carLeft + "px";
    wheelsBox.style.left = carLeft + "px";

    if (carLeft > 2000) {
      clearInterval(move);
      for (let i = 0; i < wheels.length; i++) {
        wheels[i].classList.remove("spin");
      }
      carLeft = 50;
      carBox.style.left = carLeft + "px";
      wheelsBox.style.left = carLeft + "px";
    }
  }, 50);
});

brakeBtn.addEventListener("click", function () {
  clearInterval(move);

  for (let i = 0; i < wheels.length; i++) {
    wheels[i].classList.remove("spin");
  }

  
});
