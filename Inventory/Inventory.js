/** @type {typeof import('localforage')} */
const localforage = Reflect.get(window, 'localforage')


import storeData from "../store/storeData.js"


const Inventory = document.getElementById('inventory')


async function FetchInventoryData() {
    const ItemFromDB = await localforage.getItem('inventory')

    for (let i = 0; i < storeData.length; i++) {

        for (let j = 0; j < ItemFromDB.length; j++) {

            if (storeData[i].id === ItemFromDB[j].id) {
                const InventoryCard = document.createElement('div')
                InventoryCard.classList = 'inventoryCard'
                const InventoryImg = document.createElement('img')
                InventoryImg.src = storeData[i].img
                const InventoryTital = document.createElement('h4')
                InventoryTital.textContent = storeData[i].name


                Inventory.append(InventoryCard)
                InventoryCard.append(InventoryImg)
                InventoryCard.append(InventoryTital)
                break
            } 

        }

    }
}

FetchInventoryData()

Inventory.append(InventoryCard)
