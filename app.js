let productArray = [
    { id: 1, title: 'desktop', price: 800, img: './image/desktop.webp', count: 1 },
    { id: 2, title: 'Mobile', price: 12.4, img: './image/mobile.jpg', count: 1 },
    { id: 3, title: 'Loudspeaker', price: 45.13, img: './image/Loudspeaker.jpg', count: 1 },
    { id: 3, title: 'Loptop', price: 350, img: './image/Loptop.avif', count: 1 },
    { id: 5, title: 'Headphone', price: 10.55, img: './image/headphone.jpg', count: 1 },
    { id: 6, title: 'keyboard', price: 35, img: './image/keyboard.jpg', count: 1 },
    { id: 7, title: 'S S D', price: 30.65, img: './image/ssd.jpg', count: 1 },
    { id: 8, title: 'H P', price: 400, img: './image/hploptop.avif', count: 1 },
    { id: 9, title: 'MP3', price: 5.12, img: './image/Mp3.jpg', count: 1 },
    { id: 11, title: 'USB', price: 60.80, img: './image/usb.webp', count: 1 },
    { id: 12, title: 'Mouse', price: 15, img: './image/mouse.webp', count: 1 },
    { id: 13, title: 'phone', price: 280.45, img: './image/phone.jpg', count: 1 },
    { id: 14, title: 'Modern USB', price: 80.34, img: './image/multiportusb.webp', count: 1 },
    { id: 15, title: 'Wire headPhone', price: 45, img: './image/wire headphone.webp', count: 1 },
    { id: 16, title: 'Computer desk', price: 100, img: './image/desk.webp', count: 1 },
    { id: 17, title: 'Computer Charger', price: 25.52, img: './image/charger.avif', count: 1 },
    { id: 18, title: 'Modern Chair', price: 220, img: './image/chair.webp', count: 1 },
    { id: 19, title: 'USB cable', price: 8.58, img: './image/usbcable.webp', count: 1 },
    { id: 20, title: 'Microphone', price: 120, img: './image/microphone.webp', count: 1 },
    { id: 21, title: 'Watch', price: 65.13, img: './image/watch.webp', count: 1 },
]


let basketArray = []

let productContainer = document.querySelector('.items_container')
let cartMainContainer = document.querySelector('.cart_item_container')
let removeAllProductBtn = document.querySelector('.send_info')
let totalPrice = document.querySelector('.total_price')


function displayProduct(productArray) {
    productArray.forEach(function (product) {
        let productItem = document.createElement('div')
        productItem.classList.add('item')

        let productTitaleSpan = document.createElement('span')
        productTitaleSpan.innerHTML = product.title
        productTitaleSpan.classList.add('item_title')

        let productImage = document.createElement('img')
        productImage.setAttribute('src', product.img)
        productImage.classList.add('item_image')

        let itemDetiale = document.createElement('div')
        itemDetiale.classList.add('item_detials')

        let productPriceSpan = document.createElement('span')
        productPriceSpan.innerHTML = product.price + ' $'
        productPriceSpan.classList.add('item_price')

        let addToCartButton = document.createElement('button')
        addToCartButton.classList.add('add_btn')
        addToCartButton.innerHTML = 'Add to Cart'
        addToCartButton.addEventListener('click', function () {
            addToBasketArray(product.id, product.count)
        })

        itemDetiale.append(productPriceSpan, addToCartButton)
        productItem.append(productTitaleSpan, productImage, itemDetiale)
        productContainer.append(productItem)
    })

}

function addToBasketArray(productId, countValue) {
    let isInBasket = basketArray.some(function (product) {
        return product.id == productId
    })
    if (isInBasket) {
        countValue++
        updateProductCount(productId, countValue)
        basketProductGenerator(basketArray)
        calculateProductPrice(basketArray)
    } else {
        let mainProduct = productArray.find(function (product) {
            return product.id === productId
        })
        basketArray.push(mainProduct)
        basketProductGenerator(basketArray)
        calculateProductPrice(basketArray)
    }
}

function basketProductGenerator(basketArray) {
    cartMainContainer.innerHTML = ''
    basketArray.forEach(function (product) {
        let cartItemContainer = document.createElement('div')
        cartItemContainer.className = 'cart_item'

        let cartProduct = document.createElement('div')
        cartProduct.classList.add('product')

        let cartImage = document.createElement('img')
        cartImage.setAttribute('src', product.img)
        cartImage.classList.add('cart_image')

        let cartProductName = document.createElement('p')
        cartProductName.innerHTML = product.title
        cartProductName.classList.add('product_name')

        cartProduct.append(cartImage, cartProductName)

        let cartProductPrice = document.createElement('span')
        cartProductPrice.className = 'item_price width'
        cartProductPrice.innerHTML = product.price + ' $'

        let cartProductQuantity = document.createElement('div')
        cartProductQuantity.classList.add('cart_quantity')

        let productAmountNumber = document.createElement('input')
        productAmountNumber.value = product.count
        productAmountNumber.classList.add('amount')
        productAmountNumber.setAttribute('type', 'number')
        productAmountNumber.setAttribute('placeholder', '1')
        productAmountNumber.addEventListener('change', function () {
            updateProductCount(product.id, productAmountNumber.value)
        })


        let removeButton = document.createElement('button')
        removeButton.innerHTML = 'Remove'
        removeButton.className = 'remove_btn'
        removeButton.addEventListener('click', function () {
            removeProductFromBasket(product.id, product.count)
        })

        cartProductQuantity.append(productAmountNumber, removeButton)
        cartItemContainer.append(cartProduct, cartProductPrice, cartProductQuantity)
        cartMainContainer.append(cartItemContainer)
    })
}

function removeProductFromBasket(productId, countValue) {

    basketArray.forEach(function (product) {
        if (product.id == productId) {
            if (product.count === 1) {
                basketArray = basketArray.filter(function (product) {
                    return product.id !== productId
                })
                basketProductGenerator(basketArray)
                calculateProductPrice(basketArray)

            } else {
                countValue--
                updateProductCount(productId, countValue)
            }
        }
    })

    basketProductGenerator(basketArray)
    calculateProductPrice(basketArray)
}



removeAllProductBtn.addEventListener('click', function () {
    basketArray.forEach(function (product) {
        product.count = 1
    })
    basketArray = []
    basketProductGenerator(basketArray)
    calculateProductPrice(basketArray)

})

function calculateProductPrice(basketArray) {
    let totalProductPrice = 0

    basketArray.forEach(function (product) {
        totalProductPrice += product.price * product.count
    })

    totalPrice.innerHTML = totalProductPrice + ' $'
}

function updateProductCount(productId, countValue) {
    basketArray.forEach(function (product) {
        if (product.id === productId) {
            if (countValue <= 0) {
                alert('please Enter valid value :)')
                return
            } else {
                product.count = countValue
            }
        }
    })
    calculateProductPrice(basketArray)
}

let topPart = document.querySelector('.Home')
topPart.addEventListener('click', function () {
    window.scrollTo(0, 0)
})
displayProduct(productArray)
