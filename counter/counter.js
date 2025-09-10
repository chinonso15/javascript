const counter=document.getElementById('counter')
const decrease=document.getElementById('decrease')
const increase =document.getElementById('increase')
const reset =document.getElementById('reset')

let count = 0

increase.onclick = function (){
    count++
    counter.textContent = count
}









