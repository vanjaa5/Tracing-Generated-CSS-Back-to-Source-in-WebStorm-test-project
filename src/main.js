import './style.scss'

const products = [
    { id: 1, name: 'Pizza', price: '$30', image: '/joaocleison2013-pizza-icon-7395755_1920.png' },
    { id: 2, name: 'Burger', price: '$20', image: '/clker-free-vector-images-hamburger-31775_1920.png'},
    { id: 3, name: 'Fries', price: '$15.50', image: '/tkaucic-french-fries-2819957_1920.png'},
    { id: 4, name: 'Soda', price: '$7', image: '/wixin_56k-soda-3758181_1920.png'},
    { id: 5, name: 'Orange Juice', price: '$9.95', image: '/ideativas-tlm-orange-juice-8029139_1920.png' },
]

document.querySelector('#app').innerHTML = `
  <div class="shop">
    <h1>Order your delicious food</h1>
    <div class="shop__grid">
      ${products.map(p => `
        <div class="card">
          <img class="card__image" src="${p.image}" alt="${p.name}">
          <div class="card__name">${p.name}</div>
          <div class="card__price">${p.price}</div>
          <button class="card__btn">Add to Cart</button>
        </div>
      `).join('')}
    </div>
  </div>
`