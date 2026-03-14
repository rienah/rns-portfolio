document.querySelectorAll("nav a").forEach(link => {

link.addEventListener("click", function(){

alert("Opening " + this.textContent + " section");

});

});