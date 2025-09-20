// counter code is start // counter code is start // counter code is start // counter code is start // counter code is start 
let valueDisplays = document.querySelectorAll(".num");
 let interval = 5000;
valueDisplays.forEach((valueDisplay) => {
let startValue = 0;
let endValue = parseInt(valueDisplay.getAttribute
("data-val"));
let duration = Math.floor (interval / endValue);
let counter = setInterval(function () {
startValue += 1;
valueDisplay.textContent = startValue;
if (startValue == endValue) {
clearInterval(counter);
}

}, duration);
1});
// code of respcive navbar
function myFunction() {
    var x = document.getElementById("myTopnav");
    if (x.className === "topnav") {
      x.className += " responsive";
    } else {
      x.className = "topnav";
    }
  }