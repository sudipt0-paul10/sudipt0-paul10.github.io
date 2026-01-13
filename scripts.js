// Section reveal animation
document.querySelectorAll(".card").forEach((card, index) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(20px)";

  setTimeout(() => {
    card.style.transition = "0.6s ease";
    card.style.opacity = "1";
    card.style.transform = "translateY(0)";
  }, index * 120);
});

// Skill click effect
document.querySelectorAll(".skills span").forEach(skill => {
  skill.addEventListener("click", () => {
    skill.classList.toggle("active-skill");
  });
});

// Certificate modal
function openCert(imagePath) {
  document.getElementById("certImg").src = imagePath;
  document.getElementById("certModal").style.display = "flex";
}

function closeCert() {
  document.getElementById("certModal").style.display = "none";
}

// Close when clicking outside image
document.getElementById("certModal").addEventListener("click", function(e) {
  if (e.target === this) closeCert();
});
