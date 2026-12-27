

import Dexie from "dexie";



const itemDb = new Dexie('Shop');

itemDb.version(1).stores({
    items: "++id, name, price, img, quantity"
})

export default itemDb