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
    const machineCoffieBox = document.getElementById('machineCoffieBox')

    const Coffierecipe = [3, 5, 6]

    MakeCoffie.addEventListener('click', async () => {
        const inventory = await localforage.getItem('inventory')
        machineCoffieBox.style.display = 'none'
        const quantity = Number(CoffieQuantityValue.value)
        let found = 0


        for (let i = 0; i < inventory.length; i++) {
            for (let j = 0; j < Coffierecipe.length; j++) {
                if (Coffierecipe[j] === inventory[i].id) {
                    if (inventory[i].qte >= quantity) {
                        found++
                    }

                }

            }
        }

        const ErrorLog = document.getElementById('ErrorLog')

        if (found < Coffierecipe.length) {
            ErrorLog.textContent = ''
            ErrorLog.style.display = 'block'
            const ErrorLogText = document.createElement('p')
            ErrorLogText.textContent = `Don't have enough ingredient - Buy some from the store`
            ErrorLog.append(ErrorLogText)


            setTimeout(() => {
                 ErrorLog.style.display = 'none'
            }, 5000)
            return
        }


        let coffie = await localforage.getItem('coffie') ?? 0

        coffie += quantity



        for (let i = 0; i < Coffierecipe.length; i++) {
            for (let j = 0; j < inventory.length; j++) {
                if (Coffierecipe[i] === inventory[j].id) {
                    inventory[j].qte -= quantity
                    break
                }

            }

        }




        await localforage.setItem('coffie', coffie),
            await localforage.setItem('inventory', inventory)

        document.dispatchEvent(new Event("CreatedCoffie"))
        console.log('sendin order')

    })



    console.log('end coffie')

}

MakeCoffie()
CoffieQuantity()
openCoffieUI()

