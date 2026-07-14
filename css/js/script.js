const text = "Front End Developer";
const typing = document.getElementById("typing");

let i = 0;

function ketik() {

if(i < text.length){
typing.innerHTML += text.charAt(i);
i++;
setTimeout(ketik,100);
}

}

ketik();

window.addEventListener("scroll",()=>{

const nav = document.querySelector("header");

if(window.scrollY > 50){
nav.style.boxShadow="0 0 20px rgba(0,0,0,.5)";
}else{
nav.style.boxShadow="none";
}

});