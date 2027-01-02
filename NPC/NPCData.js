

const NPCData = [
    {
        orderNumber:'#Order: 1',
        name: 'Jeff',
        order: ['coffie'],
        img: '../assest/NPC/shop-NPC-1.png',
        dialogue: [
            {
                say: 'Hear my soul speak: the very instant that I saw you, did my heart fly to your service.',
                replies: [
                    ['Is shakespeare really dead? (Question)', 1],
                    ['What do you want? (Order)', 2],
                    ['Get off, creap! (Leave)', 3],
                ],
            },


            {
                say: 'Who cares? I can be the Shakespeare of your nights!',
                replies: [
                    ['No thanks. (Leave)', 3],
                    ['What do you want? (Order)', 2],
                    ['Get off, creap. (Leave)', 3],
                ],
            },


            {
                say: 'Just give me a burger, Your Majesty!',
                replies: [
                    ['Sure (Take order)', 4],
                    ['Get off, creap (Leave)', 3],
                ],
            },

            {
                say: 'F[]k Y[]U.',
                action:'leave',
            },

            {
                say:'Ok, I will wait here!',
                action:'wait',
            },

            {
                say: 'Thanks for tha burger it takes good',
                action:'leave',
            },
        ],
        
    },

   {
        name: 'Smoke',
        order: ['pizza', 'burger'],
        img: '../assest/NPC/Shop-NPC-Smoke.png',
        dialogue: [
            {
                say: 'Yo, This is a big smoke Talking, Pack the SH:T up',
                replies: [
                    ['Whare is CJ? (Question)', 1],
                    ['Are you kidding, me? (Question)', 2],
                    ['What? (Order)', 2],
                    ['No. [Respect++] (Leave)', 3],
                ],
            },


            {
                say: 'Who cares, I can be shakespeare of yous nights!',
                replies: [
                    ['No thanks', 3],
                    ['What do want', 2],
                    ['Get off creap', 3],
                ],
            },


            {
                say: 'Just give a burger, Your Majesty!',
                replies: [
                    ['Sure', 4],
                    ['Get off creap', 3],
                ],
            },

            {
                say: 'FUck you.',
                action:'leave',
            },

            {
                say:'Ok i will wait here!',
                action:'wait',
            },

            {
                say: 'Thanks for tha burger it takes good',
                action:'leave',
            },
        ],
        
    },
]

export default NPCData