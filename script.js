let tcSpan = document.querySelector(".tcSpan");
let textArea = document.querySelector("textarea");
let themeIcons = document.querySelector(".theme-icons");
let icon = document.querySelector(".dark");
let main = document.querySelector("#main");
let subsBtn = document.querySelector("button");
const subsBtnColor = subsBtn.style.color;

textArea.addEventListener("input", function(e) {
    tcSpan.textContent = textArea.value.length;
})

icon.addEventListener("click", function(e) {
    icon.classList.toggle("light");
    icon.classList.toggle("ri-sun-fill");


    main.classList.toggle("dark-theme")
})

subsBtn.addEventListener("click", function() {
    subsBtn.style.backgroundColor = "red";
    subsBtn.style.color = "white";
    
    setTimeout (function() {
        subsBtn.style.backgroundColor = ""; 
        subsBtn.style.color = String(subsBtnColor);
    }, 1000)
})