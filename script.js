const btn = document.getElementById("themeBtn");

btn.onclick = function () {

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

btn.innerHTML="☀️";

}else{

localStorage.setItem("theme","light");

btn.innerHTML="🌙";

}

}

window.onload=function(){

if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark");

btn.innerHTML="☀️";

}

}

document.querySelector("form").onsubmit=function(e){

e.preventDefault();

alert("Message Sent Successfully!");

this.reset();

}