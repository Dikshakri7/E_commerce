fetch('https://fakestoreapi.com/products')
  .then(res => res.json())
  .then(products => {
    const container = document.getElementById('product-container');

    products.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';

      card.innerHTML = `
        <img src="${product.image}" alt="${product.title}" />
        <h3>${product.title}</h3>
        <p>₹${(product.price * 85).toFixed(0)}</p>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => {
    console.error('Error loading products:', error);
  });
