import Typed from "https://cdn.jsdelivr.net/npm/typed.js@2.1.0/+esm";
import NPCData from "./NPCData.js";

export let NPCLevel = 0

let typed
const NPC = document.getElementById('NPC')

function LoadNPC() {
    const NPCImage = document.createElement('img')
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
            document.dispatchEvent(new Event("OrderTaken"))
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