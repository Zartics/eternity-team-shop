window.addEventListener('click', function (event) {
	if (
		event.target.dataset.action === 'plus' ||
		event.target.dataset.action === 'minus'
	) {
		const counterWrapper = event.target.closest('.counter-wrapper')
		const counter = counterWrapper.querySelector('[data-counter]')
		if (event.target.dataset.action === 'plus') {
			counter.innerText = ++counter.innerText
			if (event.target.closest('.cart-wrapper')) {
				calcCartPrice1()
			}
		}
		if (event.target.dataset.action === 'minus') {
			if (parseInt(counter.innerText) > 1) {
				counter.innerText = --counter.innerText
				if (event.target.closest('.cart-wrapper')) {
					calcCartPrice1()
				}
			} else if (
				event.target.closest('.cart-wrapper') &&
				parseInt(counter.innerText) === 1
			) {
				event.target.closest('.cart-item').remove()
				toggleCartStatus()
				calcCartPrice1()
			}
		}
	}
})

const cartWrapper = document.querySelector('.cart-wrapper')
window.addEventListener('click', function (event) {
	if (event.target.hasAttribute('data-cart')) {
		const card = event.target.closest('.card')
		const productInfo = {
			id: card.dataset.id,
			imgSrc: card.querySelector('.card-img').getAttribute('src'),
			title: card.querySelector('h3').innerText,
			itemsInBox: card.querySelector('[data-items-in-box]').innerText,
			price: card.querySelector('.price').innerText,
			counter: card.querySelector('[data-counter]').innerText,
		}
		const cartItemHTML = `
      <div class="cart-item" data-id="${productInfo.id}">
        <img src="${productInfo.imgSrc}" alt="${productInfo.title}">
        <div class="cart-item__body">
          <h4>${productInfo.title}</h4>
          <small>${productInfo.itemsInBox}</small>
          <div class="details-wrapper">
            <div class="items counter-wrapper">
              <div class="items__control" data-action="minus">-</div>
              <div class="items__current" data-counter>${productInfo.counter}</div>
              <div class="items__control" data-action="plus">+</div>
            </div>
            <div class="price">${productInfo.price}</div>
          </div>
        </div>
      </div>
    `
		cartWrapper.insertAdjacentHTML('beforeend', cartItemHTML)
		toggleCartStatus()
		calcCartPrice1()
	}
})
