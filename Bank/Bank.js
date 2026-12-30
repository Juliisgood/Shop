/** @type {typeof import('localforage')} */
const localforage = Reflect.get(window, 'localforage')

function openBank() {
    const lableBank = document.getElementById('lableBank')
    const Bank = document.getElementById('Bank')

    lableBank.addEventListener('click', (event) => {
        Bank.style.display = 'flex'
    })
}


function SectionLoan() {
    
    const BankInputButton = document.getElementById('BankInputButton')
    const BankAmmout = document.getElementById('BankAmmout')

    BankInputButton.addEventListener('click', async () => {


        let getMoney = await localforage.getItem('money')

        console.log(getMoney)

        getMoney += Number(BankAmmout.value)

        console.log(getMoney)
        await localforage.setItem('money', getMoney)
        console.log(getMoney)

        Bank.style.display = 'none'
    })
    
}


openBank()
SectionLoan()