
import { NPCLevel } from "../NPC/NPC.js"
import NPCData from "../NPC/NPCData.js"




function openTab() {
    const tabLable = document.getElementById('tabLable')
    const orderTab = document.getElementById('orderTab')


    tabLable.addEventListener('click', (event) => {
        if (orderTab.style.display == 'flex') {
            orderTab.style.display = 'none'
            tabLable.textContent = 'Open tab'
            console
        } else {
            orderTab.style.display = 'flex'
            tabLable.textContent = 'Close tab'
        }
    })
}


function tabDrag() {
    const orderTab = document.getElementById('orderTab')

    let X = 0
    let Y = 0
    let isDragging = false

    orderTab.addEventListener('pointerdown', (event) => {
        isDragging = true
        orderTab.setPointerCapture(event.pointerId)
    })


    orderTab.addEventListener('pointermove', (event) => {
        if (!isDragging) {
            return
        }

        X += event.movementX
        Y += event.movementY


        orderTab.style.transform = `translate(-50%, -50%) translate(${X}px, ${Y}px)`
    })


    orderTab.addEventListener('pointerup', (event) => {
        isDragging = false
    })


    orderTab.addEventListener('pointercancel', (event) => {
        isDragging = false
    })
}


function orders() {
    document.addEventListener('OrderTaken', (event) => {
        console.log(NPCData[NPCLevel])

        const orderTabContent = document.getElementById('orderTabContent')
        

        const orderCard = document.createElement('div')
        orderCard.id = 'orderTabContentCard'

        const NPCName = document.createElement('h5')
        NPCName.id = 'orderTabContentCardTitle'
        
        const orderTabContentCardP = document.createElement('p')
        orderTabContentCardP.id = 'orderTabContentCardP'

        const orderNumber = document.createElement('h4')

    
        orderTabContent.append(orderCard)
        orderCard.append(orderNumber)
        orderCard.append(NPCName)
        orderCard.append(orderTabContentCardP)
        
        

        NPCName.textContent = "Name:" + '';
        NPCName.textContent += NPCData[NPCLevel].name
        orderNumber.textContent = NPCData[NPCLevel].orderNumber

        for (let i = 0; i < NPCData[NPCLevel].order.length; i++) {
            const orderItems = document.createElement('li')
            orderCard.append(orderItems)
            orderItems.textContent = NPCData[NPCLevel].order[i]
        }

        console.log(NPCData[NPCLevel].name)
        
    })
}


orders()
tabDrag()
openTab()



