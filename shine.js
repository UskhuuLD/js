let zuuntalwidth=50;
let baruuntalwidth=50;
let zuuntal = document.getElementsByClassName("zuuntal")[0];
let baruuntal = document.getElementsByClassName("baruuntal")[0];

let currentcountzuuntal = 50

function increasezuuntal(){
    baruuntalwidth--;
    currentcountzuuntal++;
    zuuntal.style.width = `${currentcountzuuntal}%`;
    zuuntal.textContent =`${currentcountzuuntal}%`;

}


let currentcountbaruuntal = 50

function increasebaruuntal(){
    zuuntalwidth--;
    currentcountbaruuntal++
    baruuntal.style.width = `${currentcountbaruuntal}%`
    baruuntal.textContent =`${currentcountbaruuntal}%`

}


console.log(zuuntal,'zuuntal')
console.log(baruuntal,'baruuntal')
function myAction() {
    console.log("Action triggered!");
}
