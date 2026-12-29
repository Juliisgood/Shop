
function GoToFront() {
    const shopArrowLeft = document.getElementById('shopArrowLeft')
    const shopBack = document.getElementById('shopBack')

    shopArrowLeft.addEventListener('click', (event) => {
        shopBack.style.display = 'none'
    })
}


GoToFront()