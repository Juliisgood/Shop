/** @type {typeof import('localforage')} */
const localforage = Reflect.get(window, 'localforage')

function openBank() {
    const lableBank = document.getElementById('lableBank')
    const Bank = document.getElementById('Bank')

    lableBank.addEventListener('click', (event) => {
        Bank.style.display = 'flex'
    })
}

function closeBank() {
    const BankBack = document.getElementById('BankBack')
    const Bank = document.getElementById('Bank')
    BankBack.addEventListener('click', (event) => {
        Bank.style.display = 'none'
    })
}


function SectionLoan() {

    const BankInputButton = document.getElementById('BankInputButton')
    const BankAmmout = document.getElementById('BankAmmout')


    BankInputButton.addEventListener('click', async () => {
        let Money = await localforage.getItem('money')
        let Loans = await localforage.getItem('loans') ?? []

        if (Number(BankAmmout.value) && BankAmmout.value > 0) {
            const Ammount = Number(BankAmmout.value)


            Money += Ammount

            Loans.push({
                id: crypto.randomUUID(),
                ammount: Ammount,
                paid: false,
            })



            await localforage.setItem('money', Money)
            await localforage.setItem('loans', Loans)
            console.log(Money)
            OtherLoans()
            document.dispatchEvent(new Event("LoanTaken"))
            BankAmmout.value = ''
            Bank.style.display = 'none'
        }

    })

}




async function OtherLoans() {
    const getLoans = await localforage.getItem('loans') ?? []
    const OtherLoan = document.getElementById('LoanList')

    OtherLoan.textContent = ''
    for (let i = 0; i < getLoans.length; i++) {


        let intrest = getLoans[i].ammount * 2

        const PayOutstanding = document.createElement('button')
        PayOutstanding.textContent = 'Pay Outstanding'
        PayOutstanding.id = 'PayOutstanding'

        const LoanCard = document.createElement('div')
        LoanCard.id = 'OtherLoanCard'

        const LoanAmmout = document.createElement('h1')
        LoanAmmout.textContent = `$${getLoans[i].ammount}`

        const LoanIntrest = document.createElement('h5')
        LoanIntrest.textContent = "Intrest 200%"

        const totalAmmount = document.createElement('h3')
        totalAmmount.textContent = `Total amount $${intrest + getLoans[i].ammount}`

        OtherLoan.append(LoanCard)
        LoanCard.append(LoanAmmout)
        LoanCard.append(LoanIntrest)
        LoanCard.append(totalAmmount)
        LoanCard.append(PayOutstanding)
        console.log(getLoans[i].ammount * 0.05)

    }
}

OtherLoans()
closeBank()
openBank()
SectionLoan()