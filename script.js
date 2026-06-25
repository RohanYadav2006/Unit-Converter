let inputEl = document.getElementById("input");
let btn = document.getElementById("btn");

btn.addEventListener("click", function () {
  let inputval = Number(inputEl.value);
  box1(inputval);
  box2(inputval);
  box3(inputval);
});

function box1(val) {
  let lengthEl = document.getElementById("length-el");
  let metersToFeet = (val * 3.28084).toFixed(3);
  let feetToMeters = (val / 3.28084).toFixed(3);

  lengthEl.innerText = `${val} meters = ${metersToFeet} feet | ${val} feet =  ${feetToMeters} meters`;
}

function box2(val) {
  let volumeEl = document.getElementById("volume-el");
  let litersToGallons = (val * 0.264).toFixed(3);
  let gallonsToLiters = (val / 0.264).toFixed(3);

  volumeEl.innerText = `${val} liters = ${litersToGallons} gallons | ${val} gallons = ${gallonsToLiters} liters`;
}

function box3(val) {
  let massEl = document.getElementById("mass-el");
  let kilosToPounds = (val * 2.204).toFixed(3);
  let poundsToKilos = (val / 2.204).toFixed(3);

  massEl.innerText = `${val} kilos = ${kilosToPounds} pounds | ${val} pounds = ${poundsToKilos} kilos`;
}
