function secondmaxnumber() {
    
}
let number = [19 , 20, 31, 88 ,24 ,10 , 8 ,39 ,100,100]
let max= 0;
let second=0 ;
for( i=0 ; i<number.length ; i++){
    if (number[i]>max){
        second=max ;
        max=number[i] ;
    }else if(number[i]>second && number[i] !==max){
       second=number[i];
}
    }
   console.log(second)
   secondmaxnumber()



function addnumbers(a,b) {
console.log(a+b)    
console.log(a-b)
console.log(a/b) 
console.log(a*b)
}
addnumbers(1,2)
function printtext(text) {
   console.log(text)
}
printtext('hi2')
function printlastchar(text){
    console.log(text[text.length -1])
}
printlastchar('hi2')


   //remove duplicates

 