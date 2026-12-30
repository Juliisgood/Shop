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
    const LoanPurposeInput = document.getElementById('LoanPurposeInput')

    BankInputButton.addEventListener('click', async () => {
        let Money = await localforage.getItem('money')
        let Loans = await localforage.getItem('loans') ?? []

        const Ammount = Number(BankAmmout.value)
        const Purpose = LoanPurposeInput.value

        Money += Ammount

        Loans.push({
            id: crypto.randomUUID(),
            ammount: Ammount,
            purpose: Purpose,
            paid: false,
        })



        await localforage.setItem('money', Money)
        await localforage.setItem('loans', Loans)
        console.log(Money)

        Bank.style.display = 'none'
    })

}


async function intrestCal() {
    
}



async function OtherLoans() {
    const getLoans = await localforage.getItem('loans')
    const OtherLoan = document.getElementById('OtherLoan')

    for (let i = 0; i < getLoans.length; i++) {

        let intrest = getLoans[i].ammount * 0.20
        

        const LoanCard = document.createElement('div')
        LoanCard.id = 'OtherLoanCard'

        const LoanAmmout = document.createElement('h1')
        LoanAmmout.textContent = `$${getLoans[i].ammount}`

        const LoanIntrest = document.createElement('h5')
        LoanIntrest.textContent = "Intrest $20"

        const totalAmmount = document.createElement('h3')
        totalAmmount.textContent =  `Total payble ammount $${intrest + getLoans[i].ammount}`

        OtherLoan.append(LoanCard)
        LoanCard.append(LoanAmmout)
        LoanCard.append(LoanIntrest)
        LoanCard.append(totalAmmount)
        console.log(getLoans[i].ammount * 0.05)

    }
}

OtherLoans()


openBank()
SectionLoan()