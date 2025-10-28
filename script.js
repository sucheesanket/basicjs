let count=0;

let value=document.querySelector("#value");
let increase=document.querySelector("#increase");
increase.addEventListener("click",()=>{
    count++;
    value.textContent=count;
})
let decrease=document.querySelector("#decrease");
decrease.addEventListener("click",()=>{
count--;
value.textContent=count;
})
let reset=document.querySelector("#reset");
reset.addEventListener("click",()=>{
    count=0;
    value.textContent=count;

})
