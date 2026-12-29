const orderTab = document.getElementById('orderTab')

let offsetX = 0
let offsetY = 0
let isDragging = false

orderTab.addEventListener('pointerdown', (event) => {
    isDragging = true

    const size = orderTab.getBoundingClientRect()

    offsetX = event.offsetX - size.left
    offsetY = event.offsetY - size.top

    orderTab.style.left = `${size.left}px`
    orderTab.style.top = `${size.top}px`

    orderTab.style.transform = 'none'

    orderTab.setPointerCapture(event.pointerId)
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


orderTab.addEventListener('pointercancel', (event) => {
    isDragging = false
})