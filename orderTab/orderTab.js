const orderTab = document.getElementById('orderTab')

let offsetX = 0
let offsetY = 0
let isDragging = false

orderTab.addEventListener('pointerdown', (event) => {
    isDragging = true
    offsetX = event.offsetX - orderTab.offsetLeft
    offsetY = event.offsetY - orderTab.offsetTop

    orderTab.setPointerCapture(e.pointerId)
})


orderTab.addEventListener('pointermove', (event) => {
    if (!isDragging) {
        return
    }

    orderTab.style.left = `${event.clientX - offsetX}px`
    orderTab.style.top = `${event.clientY - offsetY}px`
})


orderTab.addEventListener('pointerup', (event) => {
    isDragging = false
})