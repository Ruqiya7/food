// businesses.js
// Simple interactivity for the business boxes

// Wait until the page has loaded
document.addEventListener("DOMContentLoaded", () => {
    // Select all business boxes
    const boxes = document.querySelectorAll(".business-boxes .box");
  
    // Add click event to each box
    boxes.forEach(box => {
      box.addEventListener("click", () => {
        // Get the title of the clicked box
        const title = box.querySelector("h5").innerText;
  
        // Show a short pop-up message
        alert(`More information coming soon about: ${title}`);
      });
  
      // Optional hover effect (adds glow)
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
  