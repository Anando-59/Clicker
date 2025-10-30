let body = document.querySelector("body")

body.addEventListener("click",(e)=>{

  
  let colors = ["Red", "Yellow", "Blue", "Green", "Orange", "Purple", "Pink", "Brown", "Grey",];


  let randomColor = colors[Math.floor(Math.random() * colors.length)];

  let div = document.createElement("div");

  
  div.style.backgroundColor = randomColor;

 
  let letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  
 
  
  div.textContent = letters[Math.floor(Math.random() * letters.length)];
  
  div.classList.add("div");
  
  
  
  div.style.top = e.clientY + "px"; 
  div.style.left = e.clientX + "px"; 
  
  
  body.append(div);
});