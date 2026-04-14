function switcher(haihuseg, solihuseg,ug) {
    let string="";
    let usegorsn= false;
    for(let i = 0 ; i<ug.length ;i++){
        if(ug[i] === haihuseg && usegorsn){
            string +=solihuseh ; 
            usegorsn =true;
        }else{
            string+=ug[i];
        }
    }console.log(string)
}
switcher("e" , "a" , "baldan")

