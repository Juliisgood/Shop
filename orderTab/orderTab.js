const orderTab = document.getElementById('orderTab')

let X = 0
let Y = 0
let isDragging = false

orderTab.addEventListener('pointerdown', (event) => {
    isDragging = true

    // const size = orderTab.getBoundingClientRect()

    // offsetX = event.offsetX - size.left
    // offsetY = event.offsetY - size.top

    // orderTab.style.left = `${size.left}px`
    // orderTab.style.top = `${size.top}px`

    // orderTab.style.transform = 'none'

    orderTab.setPointerCapture(event.pointerId)
})


orderTab.addEventListener('pointermove', (event) => {
    if (!isDragging) {
        return
    }

    X += event.movementX
    Y += event.movementY

    // orderTab.style.left = `${event.clientX - offsetX}px`
    // orderTab.style.top = `${event.clientY - offsetY}px`

    orderTab.style.transform = `translate(-50%, -50%) translate(${X}px, ${Y}px)`
})


orderTab.addEventListener('pointerup', (event) => {
    isDragging = false
})


orderTab.addEventListener('pointercancel', (event) => {
    isDragging = false
})