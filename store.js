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
        const newItemQteLeft = document.createElement('p')
        const newItemQteMiddle = document.createElement('p')
        const newItemQteRight = document.createElement('p')

        // added content into Qte html
        newItemQteLeft.textContent = '←'
        newItemQteRight.textContent = '→'
        newItemQte.classList = 'ItemQte'

        // adding Qte into the card div
        newCard.append(newItemQte)
        newItemQte.append(newItemQteLeft)
        newItemQte.append(newItemQteRight)




    }
}


function OpenStore() {
    const lableStore = document.getElementById('lableStore')
    const Store = document.getElementById('Store')
    lableStore.addEventListener('click', (event) => {
        Store.style.display = 'block'
    })

}

function StoreClose() {
    const StoreClose = document.getElementById('StoreClose')
    const Store = document.getElementById('Store')
    StoreClose.addEventListener('click', (event) => (
        Store.style.display = 'none'
    ))


}






function addToCard() {
    const GetStoreAddToCartButton = document.getElementsByClassName('StoreAddtoCard')

    for (let i = 0; i < storeData.length; i++) {
        GetStoreAddToCartButton[i].addEventListener('click', (event) => {
            console.log(storeData[i])
        })

    }

}


OpenStore()
StoreClose()
LoadItemCard()
addToCard()


