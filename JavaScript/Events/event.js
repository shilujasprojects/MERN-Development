
var heading = document.getElementById("head");

var bt = document.getElementById("btn");

bt.addEventListener("click",changeColor);

heading.addEventListener("mouseover",changeBgColor);

function changeColor(){
    heading.style.color = "green";
}

function changeBgColor(){
    heading.style.backgroundColor = "crimson";
}


