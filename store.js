import storeData from "./storeData.js"







const StoreCardContainer = document.getElementById('StoreCards')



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
        const newItemQteLeft = document.createElement('button')
        const newItemQteMiddle = document.createElement('p')
        const newItemQteRight = document.createElement('button')

        let qte = 0
        // added content into Qte html
        newItemQteLeft.textContent = '←'
        newItemQteRight.textContent = '→'
        newItemQteMiddle.textContent = qte
        newItemQte.classList = 'ItemQte'

        newItemQteRight.addEventListener('click', (event) => {
            qte++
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






function addToCard() {
    const GetStoreAddToCartButton = document.getElementsByClassName('StoreAddtoCard')
    const StoreCart = document.getElementById('StoreCart')
    const newItemQte = document.getElementsByClassName('ItemQte')

    for (let i = 0; i < storeData.length; i++) {

        GetStoreAddToCartButton[i].addEventListener('click', (event) => {

            const cartCard = document.createElement('div')
            cartCard.id = 'cartCards'

            const cartCardImg = document.createElement('img')
            const cartCardTitle = document.createElement('h4')

            cartCardImg.src = storeData[i].img
            cartCardTitle.textContent = storeData[i].name

            StoreCart.append(cartCard)
            cartCard.append(cartCardImg)
            cartCard.append(cartCardTitle)

            GetStoreAddToCartButton[i].style.display = 'none'
            newItemQte[i].style.display = 'flex'

        })

    }

}

OpenStore()
StoreClosefunc()
LoadItemCard()
addToCard()


