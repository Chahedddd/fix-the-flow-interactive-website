// 1. Selecteer de knop waarmee ik mijn menu open
// let = Variable, knop = Variable name, querySelector = Variable value & Function, 
let knop = document.querySelector(".menu-knop")
let menu = document.querySelector(".menu")

// 2. Wacht tot iemand erop klikt 
// function 
// addEventListener = Function
// knop = Variable name
knop.addEventListener("click", function () {
  // 3. Verander de class, zodat deze zichtbaar wordt
  // toggle = Function
  // menu = Variable name
  menu.classList.toggle("open");
  
})