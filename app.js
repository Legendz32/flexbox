const pokemonList = [
  {
    id: 1,
    name: "Bulbasaur",
    type: "Grass",
    price: 300,
    hp: 45,
    attack: 49,
    defense: 49,
    speed: 45,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
  },
  {
    id: 4,
    name: "Charmander",
    type: "Fire",
    price: 350,
    hp: 39,
    attack: 52,
    defense: 43,
    speed: 65,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png"
  },
  {
    id: 6,
    name: "Charizard",
    type: "Fire",
    price: 1200,
    hp: 78,
    attack: 84,
    defense: 78,
    speed: 100,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png"
  },
  {
    id: 7,
    name: "Squirtle",
    type: "Water",
    price: 300,
    hp: 44,
    attack: 48,
    defense: 65,
    speed: 43,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png"
  },
  {
    id: 9,
    name: "Blastoise",
    type: "Water",
    price: 1150,
    hp: 79,
    attack: 83,
    defense: 100,
    speed: 78,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/9.png"
  },
  {
    id: 25,
    name: "Pikachu",
    type: "Electric",
    price: 500,
    hp: 35,
    attack: 55,
    defense: 40,
    speed: 90,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
  },
  {
    id: 39,
    name: "Jigglypuff",
    type: "Normal",
    price: 250,
    hp: 115,
    attack: 45,
    defense: 20,
    speed: 20,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/39.png"
  },
  {
    id: 52,
    name: "Meowth",
    type: "Normal",
    price: 280,
    hp: 40,
    attack: 45,
    defense: 35,
    speed: 90,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/52.png"
  },
  {
    id: 54,
    name: "Psyduck",
    type: "Water",
    price: 260,
    hp: 50,
    attack: 52,
    defense: 48,
    speed: 55,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/54.png"
  },
  {
    id: 59,
    name: "Arcanine",
    type: "Fire",
    price: 950,
    hp: 90,
    attack: 110,
    defense: 80,
    speed: 95,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/59.png"
  },
  {
    id: 65,
    name: "Alakazam",
    type: "Psychic",
    price: 980,
    hp: 55,
    attack: 50,
    defense: 45,
    speed: 120,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/65.png"
  },
  {
    id: 68,
    name: "Machamp",
    type: "Fighting",
    price: 900,
    hp: 90,
    attack: 130,
    defense: 80,
    speed: 55,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/68.png"
  },
  {
    id: 94,
    name: "Gengar",
    type: "Ghost",
    price: 1050,
    hp: 60,
    attack: 65,
    defense: 60,
    speed: 110,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png"
  },
  {
    id: 95,
    name: "Onix",
    type: "Rock",
    price: 600,
    hp: 35,
    attack: 45,
    defense: 160,
    speed: 70,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/95.png"
  },
  {
    id: 125,
    name: "Electabuzz",
    type: "Electric",
    price: 750,
    hp: 65,
    attack: 83,
    defense: 57,
    speed: 105,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/125.png"
  },
  {
    id: 130,
    name: "Gyarados",
    type: "Water",
    price: 1100,
    hp: 95,
    attack: 125,
    defense: 79,
    speed: 81,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/130.png"
  },
  {
    id: 133,
    name: "Eevee",
    type: "Normal",
    price: 450,
    hp: 55,
    attack: 55,
    defense: 50,
    speed: 55,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/133.png"
  },
  {
    id: 143,
    name: "Snorlax",
    type: "Normal",
    price: 1000,
    hp: 160,
    attack: 110,
    defense: 65,
    speed: 30,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png"
  },
  {
    id: 149,
    name: "Dragonite",
    type: "Dragon",
    price: 1500,
    hp: 91,
    attack: 134,
    defense: 95,
    speed: 80,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png"
  },
  {
    id: 150,
    name: "Mewtwo",
    type: "Psychic",
    price: 2500,
    hp: 106,
    attack: 110,
    defense: 90,
    speed: 130,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png"
  }
];

let cart = [];

function displayPokemon(items) {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = "";

  items.forEach((pokemon) => {
    const card = document.createElement("div");
    card.className = "pokemon-card";

    card.innerHTML = `
      <img src="${pokemon.image}" alt="${pokemon.name}" />
      <h3>#${pokemon.id} ${pokemon.name}</h3>
      <span class="type-badge type-${pokemon.type}">${pokemon.type}</span>
      <ul class="stats-list">
        <li><span>HP:</span> <strong>${pokemon.hp}</strong></li>
        <li><span>Attack:</span> <strong>${pokemon.attack}</strong></li>
        <li><span>Defense:</span> <strong>${pokemon.defense}</strong></li>
        <li><span>Speed:</span> <strong>${pokemon.speed}</strong></li>
      </ul>
      <div class="price-tag">$${pokemon.price}</div>
      <button class="add-btn" onclick="addToCart(${pokemon.id})">Add to Cart</button>
    `;

    grid.appendChild(card);
  });
}

function filterPokemon(selectedType, btnElement) {
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  btnElement.classList.add("active");

  if (selectedType === "All") {
    displayPokemon(pokemonList);
  } else {
    const filtered = pokemonList.filter((pokemon) => pokemon.type === selectedType);
    displayPokemon(filtered);
  }
}

function addToCart(pokemonId) {
  const selectedPokemon = pokemonList.find((p) => p.id === pokemonId);
  cart.push(selectedPokemon);
  updateCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");

  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = "<li>Your cart is empty.</li>";
    totalPriceEl.textContent = "0";
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement("li");
    li.className = "cart-item";
    li.innerHTML = `
      <span>${item.name} - $${item.price}</span>
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
    `;
    cartList.appendChild(li);
  });

  totalPriceEl.textContent = total;
}

displayPokemon(pokemonList);
