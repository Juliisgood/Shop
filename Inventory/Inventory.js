/** @type {typeof import('localforage')} */
const localforage = Reflect.get(window, 'localforage')


import storeData from "../store/storeData.js"


const Inventory = document.getElementById('inventory-box')

document.addEventListener('ItemBuyed',  () =>{
    FetchInventoryData()
})


document.addEventListener('CreatedCoffie', async () => {
    await removeItem()
    await FetchInventoryData()
})

async function FetchInventoryData() {

    Inventory.textContent = ''

    const ItemFromDB = await localforage.getItem('inventory') ?? []

    for (let i = 0; i < storeData.length; i++) {

        for (let j = 0; j < ItemFromDB.length; j++) {

            if (storeData[i].id === ItemFromDB[j].id) {
                const InventoryCard = document.createElement('div')
                InventoryCard.classList = 'inventoryCard'


                const InventoryImg = document.createElement('img')
                InventoryImg.src = storeData[i].img

                const InventoryInfo = document.createElement('div')
                InventoryInfo.classList = 'inventoryInfo'

                const InventoryTital = document.createElement('h4')
                InventoryTital.textContent = storeData[i].name

                const InventoryQte = document.createElement('h5')
                InventoryQte.textContent = `Quantity ${ItemFromDB[j].qte}`


                Inventory.append(InventoryCard)
                InventoryCard.append(InventoryImg)
                InventoryCard.append(InventoryInfo)

                InventoryInfo.append(InventoryTital)
                InventoryInfo.append(InventoryQte)
                break
            }

        }

    }
}


async function removeItem() {

    const ItemFromDB = await localforage.getItem('inventory') ?? []

    for (let i = ItemFromDB.length - 1; i >= 0; i--) {
        if (ItemFromDB[i].qte < 1) {
            await ItemFromDB.splice(i, 1)
        }

    }

    await localforage.setItem('inventory', ItemFromDB)
}


function InventoryClose() {
    const Inventory = document.getElementById('inventory')
    const inventoryClose = document.getElementById('inventoryClose')
    inventoryClose.addEventListener('click', () => {
        Inventory.style.display = 'none'

    })
}


function InventoryOpen() {
    const Inventory = document.getElementById('inventory')
    const lableBagpack = document.getElementById('lableBagpack')

    lableBagpack.addEventListener('click', () => {
        Inventory.style.display = 'grid'
    })
}


removeItem()
InventoryOpen()
InventoryClose()
FetchInventoryData()

