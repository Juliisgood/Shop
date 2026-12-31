/** @type {typeof import('localforage')} */
const localforage = Reflect.get(window, 'localforage')


import storeData from "../store/storeData.js"


const Inventory = document.getElementById('inventory')
const InventoryCard = document.createElement('div')

async function FetchInventoryData() {
    const ItemFromDB = await localforage.getItem('inventory')

    for (let i = 0; i < storeData.length; i++) {

        for (let j = 0; j < ItemFromDB.length; j++) {

            if (storeData[i].id === ItemFromDB[j].id) {
                console.log(storeData[i].img)
                break
            } 

        }


    }
}

FetchInventoryData()

Inventory.append(InventoryCard)
