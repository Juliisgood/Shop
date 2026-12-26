import storeData from "./storeData.js"





const StoreCardContainer = document.getElementById('StoreCards')




for (let i = 0; i < storeData.length; i++) {

    const newCard = document.createElement('div')
    const newCardItemName = document.createElement('h3')
    const NewCardItemImage = document.createElement('img')
    newCard.classList = 'StoreCard'

    newCardItemName.textContent = storeData[i].name
    NewCardItemImage.src = storeData[i].img
    StoreCardContainer.append(newCard)



    newCard.append(NewCardItemImage)
    newCard.append(newCardItemName)

    const newItemCartButton = document.createElement('button')
    newItemCartButton.textContent = 'add to cart'

    newCard.append(newItemCartButton)

    


    const newItemQte = document.createElement('div')
    const newItemQteLeft = document.createElement('p')
    const newItemQteMiddle = document.createElement('p')
    const newItemQteRight = document.createElement('p')


    newItemQteLeft.textContent = '←'
    newItemQteRight.textContent = '→'
    newItemQte.classList = 'ItemQte'

    newCard.append(newItemQte)
    newItemQte.append(newItemQteLeft)
    newItemQte.append(newItemQteRight)




}



function addToCard() {
    
}


