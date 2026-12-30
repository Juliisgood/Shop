/** @type {typeof import('localforage')} */
const localforage = Reflect.get(window, 'localforage')


const shopArrowRight = document.getElementById('shopArrowRight')
const shopBack = document.getElementById('shopBack')

shopArrowRight.addEventListener('click', (event) => {
    shopBack.style.display = 'flex'
})


async function money () {

    const money = await localforage.getItem('money') ?? 400
    const Money = document.getElementById('Money')
    const MoneyText = document.createElement('p')

    MoneyText.textContent = `$ ${money}`

    Money.append(MoneyText)

    await localforage.setItem('money', money)
}

money()