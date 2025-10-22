// Simple interactivity: log button clicks to console
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
      console.log(`Clicked: ${btn.textContent.trim()}`);
    });
  });
  

 