
// join.js
// Form validation and success message

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("joinForm");
    const successMessage = document.getElementById("successMessage");
  
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // prevent reload
  
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const role = document.getElementById("role").value;
      const message = document.getElementById("message").value.trim();
  
      // Basic validation
      if (!name || !email || !role || !message) {
        alert("⚠️ Please fill in all required fields.");
        return;
      }
  
      // Validate email format
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!emailPattern.test(email)) {
        alert("⚠️ Please enter a valid email address.");
        return;
      }
  
      // Simulated success message
      successMessage.style.display = "block";
      form.reset();
  
      // Hide success message after 5 seconds
      setTimeout(() => {
        successMessage.style.display = "none";
      }, 5000);
    });
  });
  