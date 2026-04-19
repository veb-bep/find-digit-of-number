const elForm = document.querySelector('.form')
const elInput = document.querySelector('.input')
const elText = document.querySelector('.text')

elForm.addEventListener('submit', e => {
    e.preventDefault()

    let t = elInput.value
    elInput.value = ""
    elInput.focus()

    let i = 0
    while(t > 0){
        t = parseInt(t / 10)
        i++
    }
    elText.textContent =`${i} xonali son`
})