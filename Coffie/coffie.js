/** @type {typeof import('localforage')} */
const localforage = Reflect.get(window, 'localforage')


function openCoffieUI() {
    const machineCoffie = document.getElementById('machineCoffie')
    const machineCoffieBox = document.getElementById('machineCoffieBox')


    machineCoffie.addEventListener('click', (event) => {

        if (machineCoffieBox.style.display == 'flex') {
            machineCoffieBox.style.display = 'none'
        } else {
            machineCoffieBox.style.display = 'flex'
        }

    })
}


function CoffieQuantity() {
    const CoffieQuantityLeft = document.getElementById('CoffieQuantityLeft')
    const CoffieQuantityValue = document.getElementById('CoffieQuantityValue')
    const CoffieQuantityRight = document.getElementById('CoffieQuantityRight')

    let count = 1

    CoffieQuantityLeft.addEventListener('click', (event) => {
        if (count > 1) {
            count--
            CoffieQuantityValue.value = count
        }

    })

    CoffieQuantityRight.addEventListener('click', (event) => {
        count++
        CoffieQuantityValue.value = count
    })


}


async function MakeCoffie() {
    console.log('made coffie')
    const MakeCoffie = document.getElementById('MakeCoffie')
    const CoffieQuantityValue = document.getElementById('CoffieQuantityValue')



    const Coffierecipe = [3, 5, 6]



    MakeCoffie.addEventListener('click', async () => {
        const inventory = await localforage.getItem('inventory')
        const quantity = Number(CoffieQuantityValue.value)
        let found = 0


        for (let i = 0; i < inventory.length; i++) {
            for (let j = 0; j < Coffierecipe.length; j++) {
                if (Coffierecipe[j] === inventory[i].id) {
                    console.log(inventory[i].id + "Item found")
                    if (inventory[i].qte >= CoffieQuantityValue.value) {
                        found++
                    }

                }

            }
        }

        if(found <= Coffierecipe.length){
            console.log('Not enough ingredients')
        }


        let coffie = await localforage.getItem('coffie') ?? 0

        coffie += quantity

        await localforage.setItem('coffie', coffie)
    })



    console.log('end coffie')

    MakeCoffie.addEventListener('click', (event) => {
        console.log(CoffieQuantityValue.value)
    })
}

MakeCoffie()
CoffieQuantity()
openCoffieUI()

