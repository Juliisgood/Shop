import Typed from "https://cdn.jsdelivr.net/npm/typed.js@2.1.0/+esm";
import NPCData from "./NPCData.js";

let NPCLevel = 0
let typed


function LoadNPC() {

    // Load NPC image
    const NPC = document.getElementById('NPC')
    const NPCImage = document.createElement('img')
    NPCImage.src = NPCData[NPCLevel].img

    NPC.append(NPCImage)
    console.log(NPCData[NPCLevel].img)

    LoadDialogue(0)
}

function LoadDialogue(step) {

    const dialogue = NPCData[NPCLevel].dialogue[step]
    const replies = document.getElementById('dialogue-Options')

    replies.textContent =''



    if(typed) {
        typed.destroy()
    }


    typed = new Typed('#dialogueText', {
        strings: [dialogue.say],
        typeSpeed: 40,
        showCursor: false,

        onComplete: () => {
            if (dialogue.action === 'leave') {
                setTimeout(NextNPC, 200)
            }

            if (dialogue.action === 'wait') {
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


function NextNPC() {
    NPCLevel++
    console.log(NPC + 'hey')
    NPC.textContent = ''

    if(NPCLevel < NPCData.length){
        LoadNPC()
    }else{
        typed.destroy()
    }

}




LoadNPC()