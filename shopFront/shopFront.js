

const shopArrowRight = document.getElementById('shopArrowRight')
const shopBack = document.getElementById('shopBack')

shopArrowRight.addEventListener('click', (event) => {
    shopBack.style.display = 'flex'
})


function money() {

    const money = 400

    const Money = document.getElementById('Money')
    const MoneyText = document.createElement('p')

    MoneyText.textContent = `$ ${money}`

    Money.append(MoneyText)
}

money()