// 🌾 Dummy data for farmer categories
const farmersData = [
    {
      title: "Organic Vegetable Farmers",
      description: "Supplying fresh, pesticide-free vegetables directly to local shops.",
      image: "./images/vegetables.jpg"
    },
    {
      title: "Honey Producers",
      description: "Producing natural honey using sustainable beekeeping methods.",
      image: "./images/honey.jpg"
    },
    {
      title: "Fruit Growers",
      description: "Providing seasonal fruits grown with care and local knowledge.",
      image: "./images/fruites.jpg"
    },
    {
      title: "Grain & Wheat Farmers",
      description: "Ensuring food security through quality grain production.",
      image: "./images/wheat.jpg"
    }
  ];
  
  // 🌿 Dynamically add cards to the page
  const container = document.getElementById("farmersContainer");
  
  farmersData.forEach(farmer => {
    const card = document.createElement("div");
    card.className = "col-md-6 col-lg-3 mb-4";
    card.innerHTML = `
      <div class="card h-100">
        <img src="${farmer.image}" class="card-img-top" alt="${farmer.title}">
        <div class="card-body text-center">
          <h5 class="card-title text-success fw-bold">${farmer.title}</h5>
          <p class="card-text text-muted">${farmer.description}</p>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
  