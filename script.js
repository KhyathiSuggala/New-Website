var text1 =document.querySelector("#text1");
var text2 =document.querySelector("#text2");
var text3 =document.querySelector("#text3");
var btn1 =document.querySelector("#btn1");
var btn2 =document.querySelector("#btn2");
var btn3 =document.querySelector("#btn3");  
btn1.addEventListener("click",()=>{
    text1.innerHTML = "Button 1 clicked!";
});
btn2.addEventListener("click",()=>{
    text2.innerHTML = "Button 2 clicked!";
    text2.style.backgroundColor = "red";
});
btn3.addEventListener("click",()=>{
    text3.innerHTML = "Button 3 clicked!";
    text3.style.backgroundColor = "rgba(0, 255, 0, 0.5)";
});