
const para=document.querySelector('p')
const Character= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
const text= para.innerText

// var iteration = 0

// para.addEventListener('mouseenter',()=>{

// setInterval(()=>{

//    const str= text.split('').map((char,index)=>{

//     if(index<iteration){
//         return char
//     }
//         return Character.split('')[Math.floor(Math.random()*Character.length)]
//     }).join('')
//     para.innerText=str
//     iteration +=0.25
// },20)

// })


var iteration = 0;




para.addEventListener('mouseenter',()=>{

function randomText(){

    const str= text.split('').map((char,index)=>{
        if(index < iteration){
            return char
        }
        return Character.split('')[Math.floor(Math.random() *52)]

    }).join('')
para.innerText=str
    iteration += 0.25


}

setInterval(randomText,30)

 })
 