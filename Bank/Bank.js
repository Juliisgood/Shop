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
            id:crypto.randomUUID(),
            ammount:Ammount,
            purpose: Purpose,
            paid:false, 
            intrest:5,
            time:Date.now()
        })


       
        await localforage.setItem('money', Money)
        await localforage.setItem('loans', Loans)
        console.log(Money)

        Bank.style.display = 'none'
    })
    
}



async function OtherLoans() {
    const getLoans = await localforage.getItem('loans')

    const LoanCard = document.createElement('div')
    const LoanAmmout = document.createElement('h1')
    const LoanIntrest

    for (let i = 0; i < getLoans.length; i++) {
        console.log(getLoans[i].ammount)
        
    }
}

OtherLoans()


openBank()
SectionLoan()