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

}


