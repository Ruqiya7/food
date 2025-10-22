
document.addEventListener("DOMContentLoaded", () => {
    const boxes = document.querySelectorAll(".training-boxes .box");
  
    boxes.forEach(box => {
      box.addEventListener("click", () => {
        const title = box.querySelector("h5").innerText;
        alert(`Learn more soon about: ${title}`);
      });
  
      box.addEventListener("mouseenter", () => {
        box.style.boxShadow = "0 8px 25px rgba(0, 150, 0, 0.2)";
        box.style.transform = "translateY(-5px)";
      });
  
      box.addEventListener("mouseleave", () => {
        box.style.boxShadow = "";
        box.style.transform = "";
      });
    });
  });
  