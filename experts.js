// experts.js
// Adds interactivity to the expert boxes

document.addEventListener("DOMContentLoaded", () => {
    const boxes = document.querySelectorAll(".expert-boxes .box");
  
    boxes.forEach(box => {
      box.addEventListener("click", () => {
        const title = box.querySelector("h5").innerText;
        alert(`Experts in "${title}" collaborate with farmers and businesses to improve food systems.`);
      });
  
      box.addEventListener("mouseenter", () => {
        box.style.boxShadow = "0 8px 25px rgba(0, 128, 0, 0.25)";
        box.style.transform = "translateY(-5px)";
      });
  
      box.addEventListener("mouseleave", () => {
        box.style.boxShadow = "";
        box.style.transform = "";
      });
    });
  });
  