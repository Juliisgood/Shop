/** @type {typeof import('localforage')} */
const localforage = Reflect.get(window, 'localforage')


const shopArrowRight = document.getElementById('shopArrowRight')
const shopBack = document.getElementById('shopBack')

shopArrowRight.addEventListener('click', (event) => {
    shopBack.style.display = 'flex'
})


async function money() {
    const money = await localforage.getItem('money') ?? 0
    const Money = document.getElementById('Money')

    Money.textContent = ''
    const MoneyText = document.createElement('p')

    MoneyText.textContent = `$ ${money}`

    Money.append(MoneyText)

    await localforage.setItem('money', money)
}

document.addEventListener('LoanTaken', (event) => {
    money()
    console.log('added')
})


document.addEventListener('ItemBuyed', () => {
    money()
    console.log('Item buyed')
})

money()


function CloseError() {
    const ErrorLogClose = document.getElementById('ErrorLogClose')
    const ErrorLog = document.getElementById('ErrorLog')
    ErrorLogClose.addEventListener('click', () => {
        ErrorLog.style.display = 'none'
    })
}

CloseError()