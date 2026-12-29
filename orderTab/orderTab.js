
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
        

        const orderTabContentCard = document.createElement('div')
        orderTabContentCard.id = 'orderTabContentCard'

        const orderTabContentCardTitle = document.createElement('h4')
        orderTabContentCardTitle.id = 'orderTabContentCardTitle'

        const orderTabContentCardP = document.createElement('p')
        orderTabContentCardP.id = 'orderTabContentCardP'

        orderTabContent.append(orderTabContentCard)
        orderTabContentCard.append(orderTabContentCardTitle)
        orderTabContentCard.append(orderTabContentCardP)

        orderTabContentCardTitle.textContent = NPCData[NPCLevel].name
        console.log(NPCData[NPCLevel].name)
        
    })
}


orders()
tabDrag()
openTab()



