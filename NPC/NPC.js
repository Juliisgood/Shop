import NPCData from "./NPCData.js";

const NPCLevel = 0

function LoadNPC() {

    // Load NPC image
    const NPC = document.getElementById('NPC')
    const NPCImage = document.createElement('img')
    NPCImage.src = NPCData[NPCLevel].img

    NPC.append(NPCImage)
    console.log(NPCData[NPCLevel].img)

    //Load NPC dialogue
    const dialogue = document.getElementById('dialogue')
    const dialogueText = document.createElement

}


function NextNPC(){
    NPCLevel++
}




LoadNPC()