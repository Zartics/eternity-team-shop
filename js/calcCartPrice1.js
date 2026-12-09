function calcCartPrice1() {
	const cartWrapper = document.querySelector('.cart-wrapper')
	const priceElements = cartWrapper.querySelectorAll('.price')
	const totalPriceEl = document.querySelector('.total-price')

	let priceTotal = 0

	priceElements.forEach(function (item) {
		const amountEl = item.closest('.cart-item').querySelector('[data-counter]')
		const cleanPrice = parseInt(item.innerText.replace(/\s+/g, ''))
		priceTotal += cleanPrice * parseInt(amountEl.innerText)
	})

	totalPriceEl.innerText = priceTotal.toLocaleString('uk-UA')
}
