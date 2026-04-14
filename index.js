let username = prompt('ta neree oruulna uu');
console.log(username)
let age = prompt(`${name} ta nasaa oruulna uu `);
console.log(age)

let op= prompt('ta ymar uildel hiihve(+;-,/,*) uildel hiij bolno');
let number1 = prompt('ta a too oruulna uu');
let number2 = prompt('ta b too oruulna uu');

add(a,b)
function nemeh(a,b){
    console.log(Number(a)+Number(b))
}
function hasah(a,b){
    console.log(Number(a)-Number(b))
    
}
function huvaah(a,b){
    console.log(Number(a)/Number(b))
    
}
function urjih(a,b){
    console.log(Number(a)*Number(b))
    
}
if(op === "+"){
     nemeh(a,b)
}else if(op === "-"){
   hasah(a,b)

}else if(op === "/"){
    huvaah(a,b)

}else if(op === "*"){
    urjih(a,b)
    
}else{
    console.log('ta zov temdegt oruulna uu')
}
add(a,b)