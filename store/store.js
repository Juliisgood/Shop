/** @type {typeof import('localforage')} */
const localforage = Reflect.get(window, 'localforage')
import storeData from "./storeData.js"


const StoreCardContainer = document.getElementById('StoreCards')

let cart = []

function LoadItemCard() {

    for (let i = 0; i < storeData.length; i++) {

        // Created card html
        const newCard = document.createElement('div')
        const newCardItemName = document.createElement('h3')
        const NewCardItemImage = document.createElement('img')
        newCard.classList = 'StoreCard'

        // fetching the data from storeData
        newCardItemName.textContent = storeData[i].name
        NewCardItemImage.src = storeData[i].img

        // Adding data HTML into parent div
        StoreCardContainer.append(newCard)
        newCard.append(NewCardItemImage)
        newCard.append(newCardItemName)

        // created add to cart button
        const newItemCartButton = document.createElement('button')
        newItemCartButton.classList = 'StoreAddtoCard'
        newItemCartButton.textContent = 'add to cart'


        // adding into card
        newCard.append(newItemCartButton)




        // created Qte HTML
        const newItemQte = document.createElement('div')
        newItemQte.classList = 'ItemQte'


        const newItemQteLeft = document.createElement('button')
        newItemQteLeft.textContent = '←'


        let qte = 1
        const newItemQteMiddle = document.createElement('p')
        newItemQteMiddle.textContent = qte


        const newItemQteRight = document.createElement('button')
        newItemQteRight.textContent = '→'



        // added content into Qte html






        newItemQteRight.addEventListener('click', (event) => {
            qte++

            let item;
            for (let j = 0; j < cart.length; j++) {
                if (cart[j].id === storeData[i].id) {
                    item = cart[j]
                    item.qte = qte
                }
            }

            const price = document.getElementById('price-' + item.id)

            price.textContent = storeData[i].price * qte
            newItemQteMiddle.textContent = qte
        })


        newItemQteLeft.addEventListener('click', (event) => {

            const cartCard = document.getElementById('cartCards')

            if (qte > 1) {
                qte = qte - 1
            } else {
                newItemQte.style.display = 'none'
                newItemCartButton.style.display = 'block'
                cartCard.remove()
            }

            let item;

            for (let j = 0; j < cart.length; j++) {
                if (cart[j].id === storeData[i].id) {
                    item = cart[j]
                }
            }

            item.qte = qte

            const price = document.getElementById('price-' + item.id)

            price.textContent = storeData[i].price * qte
            newItemQteMiddle.textContent = qte
        })




        // adding Qte into the card div
        newCard.append(newItemQte)
        newItemQte.append(newItemQteLeft)
        newItemQte.append(newItemQteMiddle)
        newItemQte.append(newItemQteRight)





    }
}




function OpenStore() {
    const lableStore = document.getElementById('lableStore')
    const Store = document.getElementById('Store')
    lableStore.addEventListener('click', (event) => {
        Store.style.display = 'flex'
    })

}

function StoreClosefunc() {

    const StoreClose = document.getElementById('StoreClose')
    const Store = document.getElementById('Store')

    StoreClose.addEventListener('click', (event) => (
        Store.style.display = 'none'
    ))


}


function BuyNow() {
    const cartBuy = document.createElement('button')
    cartBuy.id = 'cartBuy'
    cartBuy.textContent = 'Buy Now'
    const Store = document.getElementById('Store')

    const StoreCart = document.getElementById('StoreCart')

    StoreCart.append(cartBuy)

    cartBuy.addEventListener('click', () => {
        cartBuy.disabled = true
        BuyNowItem()
        cartBuy.disabled = false
        Store.style.display = 'none'
    })
}

async function BuyNowItem() {


    const ErrorLog = document.getElementById('ErrorLog')


    let inventory = await localforage.getItem('inventory') ?? []
    let totalPrice = 0
    const money = await localforage.getItem('money') ?? 0

    if (cart.length === 0) {
        return
    }


    for (let i = 0; i < cart.length; i++) {
        totalPrice += (cart[i].qte * cart[i].price)
    }

    if (money < totalPrice) {
        ErrorLog.style.display = 'block'
        const ErrorLogText = document.createElement('p')
        ErrorLogText.textContent = `Don't have enough money - Take a Loan`
        ErrorLog.append(ErrorLogText)
        return
    }


    for (let i = 0; i < cart.length; i++) {

        let found = false

        for (let j = 0; j < inventory.length; j++) {
            if (cart[i].id === inventory[j].id) {
                found = true
                break
            }
        }

        if (found === false) {
            inventory.push(cart[i])
        }

    }


    let NewMoney = money - totalPrice

    await localforage.setItem('money', NewMoney)
    await localforage.setItem('inventory', inventory)
    document.dispatchEvent(new Event("ItemBuyed"))

    cart = []


}



function addToCard() {
    const GetStoreAddToCartButton = document.getElementsByClassName('StoreAddtoCard')
    const StoreCart = document.getElementById('StoreCart')
    const newCartItem = document.getElementsByClassName('ItemQte')


    for (let i = 0; i < storeData.length; i++) {

        GetStoreAddToCartButton[i].addEventListener('click', (event) => {

            const cartCard = document.createElement('div')
            cartCard.id = 'cartCards'

            const cartCardDetails = document.createElement('div')
            const cartCardImg = document.createElement('img')
            const cartCardTitle = document.createElement('h4')
            const cartCardPrice = document.createElement('p')

            cartCardPrice.classList = 'cartCardPrice'
            cartCardPrice.id = 'price-' + storeData[i].id


            cartCardImg.src = storeData[i].img
            cartCardTitle.textContent = storeData[i].name
            cartCardPrice.textContent = storeData[i].price



            StoreCart.append(cartCard)
            cartCard.append(cartCardImg)
            cartCard.append(cartCardDetails)
            cartCardDetails.append(cartCardTitle)
            cartCardDetails.append(cartCardPrice)

            GetStoreAddToCartButton[i].style.display = 'none'
            newCartItem[i].style.display = 'flex'


            cart.push({
                id: storeData[i].id,
                qte: 1,
                price: storeData[i].price
            })

        })

    }

}



BuyNow()
OpenStore()
StoreClosefunc()
LoadItemCard()
addToCard()


