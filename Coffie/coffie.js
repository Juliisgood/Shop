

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


function MakeCoffie(){
    
}


CoffieQuantity()

openCoffieUI()

