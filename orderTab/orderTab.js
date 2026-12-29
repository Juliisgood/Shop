import { NPCLevel } from "../NPC/NPC.js"
import NPCData from "../NPC/NPCData.js"


document.addEventListener('OrderTaken', (event) => {
    console.log(NPCData[NPCLevel])
})
console.log(NPCLevel)

function openTab() {
    const tabLable = document.getElementById('tabLable')
    const orderTab = document.getElementById('orderTab')


    tabLable.addEventListener('click', (event) => {
        if (orderTab.style.display == 'none') {
            orderTab.style.display = 'flex'
            tabLable.textContent = 'close Tab'
            console
        } else {
            orderTab.style.display = 'none'
            tabLable.textContent = 'Open tab'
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

}


orders()
tabDrag()
openTab()



