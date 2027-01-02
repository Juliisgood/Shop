import Typed from "https://cdn.jsdelivr.net/npm/typed.js@2.1.0/+esm";
import NPCData from "./NPCData.js";

export let NPCLevel = 0

let typed
const NPC = document.getElementById('NPC')

function LoadNPC() {
    NPC.style.display = 'flex'
    const NPCImage = document.createElement('img')
    NPCImage.draggable = false
    
    NPCImage.src = NPCData[NPCLevel].img
    NPC.append(NPCImage)
    LoadDialogue(0)
}

function LoadDialogue(step) {

    const dialogue = NPCData[NPCLevel].dialogue[step]
    const replies = document.getElementById('dialogue-Options')
    const dialogueUI = document.getElementById('dialogue')
    dialogueUI.style.display = 'flex'


    replies.textContent = ''



    if (typed) {
        typed.destroy()
    }


    typed = new Typed('#dialogueText', {
        strings: [dialogue.say],
        typeSpeed: 40,
        showCursor: false,

        onComplete: () => {
            if (dialogue.action === 'leave') {
                setTimeout(Idle, 300)
            }

            if (dialogue.action === 'wait') {
                document.dispatchEvent(new Event("OrderTaken"))
                const dialogue = document.getElementById('dialogue')
                dialogue.style.display = 'none'
                console.log('wating for food')
            }

            if (dialogue.replies) {
                for (let i = 0; i < dialogue.replies.length; i++) {

                    const replyButton = document.createElement('button')

                    replyButton.textContent = dialogue.replies[i][0]


                    replyButton.addEventListener('click', (event) => {
                        LoadDialogue(dialogue.replies[i][1])
                    })

                    replies.append(replyButton)

                }
            }
        }
    })

}


function Idle() {
    const dialogue = document.getElementById('dialogue')
    dialogue.style.display = 'none'
    NPC.style.display = 'none'

    let count = 5

    const TimerUI = document.getElementById('TimerUI')
    const TimerUIText = document.createElement('p')

    TimerUI.append(TimerUIText)

    TimerUI.style.display = 'block'

    TimerUIText.textContent = `Next order in ${count}`

    const timer = setInterval(() => {
        TimerUIText.textContent = `Next order in ${count}`
        count--
        console.log('New customer comming it' + count)
    }, 1000)

    setTimeout(() => {
        TimerUIText.remove()

        clearInterval(timer)
        NextOrder()
    }, 6000)
}


function NextOrder() {
    NPCLevel++

    NPC.textContent = ''

    if (NPCLevel < NPCData.length) {
        LoadNPC()
    } else {
        typed.destroy()
    }

}




LoadNPC()