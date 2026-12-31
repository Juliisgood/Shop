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

    const inventory = await localforage.getItem('inventory')

    const Coffierecipe = [3, 5, 6]


    MakeCoffie.addEventListener('click', () => {
        for (let i = 0; i < inventory.length; i++) {
            for (let j = 0; j < Coffierecipe.length; j++) {
                if (Coffierecipe[j] === inventory[i].id) {
                    console.log(inventory[i].id + "Item found")
                    if (inventory[i].qte >= CoffieQuantityValue.value) {
                        console.log('Qte Matched' + " " + "Coffie made")
                    }else{
                        console.log('Qte not matched' + " " + "Coffie not made")
                    }

                    break
                } else {
                    console.log('Item not found')
                }


            }
        }
    })



    console.log('end coffie')

    MakeCoffie.addEventListener('click', (event) => {
        console.log(CoffieQuantityValue.value)
    })
}

MakeCoffie()
CoffieQuantity()
openCoffieUI()

