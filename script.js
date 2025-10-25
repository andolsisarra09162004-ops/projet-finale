window.addEventListener("load", function()  {
alert("Bienvenue sur notre site !");
});
const hearts = document.querySelectorAll(".heart");
hearts.forEach(function(button) {
  button.addEventListener('click', function() {
    this.classList.toggle('liked');
  });
});

document.querySelectorAll(".delete").forEach(function (trash) {
trash.addEventListener("click", function () {
if (confirm("Voulez-vous vraiment supprimer cet élément ?")) {
const item = this.closest(".item");
if (item) item.remove();
}
});
});
const commanderBtn = document.querySelector(".Commander button[type='submit']");
if (commanderBtn) {commanderBtn.addEventListener("click", function (e) {
e.preventDefault();
this.style.backgroundColor = "#28a745"; 
this.textContent = "Commande effectuée ";
alert("Commande effectuée avec succès !");
});
commanderBtn.addEventListener("mouseover", function () {
  commanderBtn.style.transform = "scale(1.05)";
});
commanderBtn.addEventListener("mouseout", function () {
  commanderBtn.style.transform = "scale(1)";
});
}
const toggleTheme = document.getElementById("toggle-theme");
if (toggleTheme) {
toggleTheme.addEventListener("click", function () {
document.body.classList.toggle("dark");
toggleTheme.textContent = document.body.classList.contains("dark")
? "☀️ Mode clair"
: "🌙 Mode sombre";
});
}

