import Typed from "typed.js";
import NPCData from "./NPCData.js";

const NPCLevel = 0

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

            for (let i = 0; i < dialogue.replies.length; i++) {
                const replyButton = document.createElement('button')
                replyButton.textContent = dialogue.replies[0]
                // replies.


                replies.append(replyButton)

            }
        }
    })

}


function NextNPC() {
    NPCLevel++
}




LoadNPC()