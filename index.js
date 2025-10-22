    const apiURL = 'https://api.escuelajs.co/api/v1/products/';
  let allProducts = [];
  let filteredProducts = [];

  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const productsContainer = document.getElementById('productsContainer');
  const sortAZBtn = document.getElementById('sortAZ');
  const sortZABtn = document.getElementById('sortZA');

  // Fetch products from API
async function fetchProducts() {
  try {
    const response = await fetch(apiURL);
    const data = await response.json();
    allProducts = data;
    filteredProducts = [...allProducts];
    populateCategories();
    displayProducts(filteredProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
  }
}

// Populate category dropdown
function populateCategories() {
  const categories = [...new Set(allProducts.map(p => p.category.name))];
  categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
  });
}

// Display products
function displayProducts(products) {
  productsContainer.innerHTML = '';
  if (products.length === 0) {
    productsContainer.innerHTML = '<p>No products found.</p>';
    return;
  }
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = product.images[0] || '';
    img.alt = product.title;

    const body = document.createElement('div');
    body.className = 'card-body';

    const title = document.createElement('div');
    title.className = 'card-title';
    title.textContent = product.title;

    const price = document.createElement('div');
    price.className = 'card-price';
    price.textContent = `$${product.price}`;

    body.appendChild(title);
    body.appendChild(price);

    card.appendChild(img);
    card.appendChild(body);

    productsContainer.appendChild(card);
  });
}

// Filter functions
function filterProducts() {
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === 'all' || product.category.name === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  displayProducts(filteredProducts);
}

// Sorting functions
function sortProductsAZ() {
  filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
  displayProducts(filteredProducts);
}

function sortProductsZA() {
  filteredProducts.sort((a, b) => b.title.localeCompare(a.title));
  displayProducts(filteredProducts);
}

// Event Listeners
searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);
document.getElementById('sortAZ').addEventListener('click', sortProductsAZ);
document.getElementById('sortZA').addEventListener('click', sortProductsZA);

// Initialize
fetchProducts();