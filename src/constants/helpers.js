// helpers.js

import {bestSellingTv as tvs} from "./inventory.js";

export function itemsSold(list) {
    let total = 0;
    for (let i = 0; i < list.length; i++) {
    total += list[i].sold;
    }
    return total;
}

export function somOfItems(total, tvs) {
    return total + tvs.sold;
}

export function itemsSoldd(list) {
    const amountSold = list.reduce(somOfItems, 0);

return amountSold;
}



export function amountBought(list) {
    let atOriginalStock = 0;
    for (let i = 0; i < list.length; i++) {
        atOriginalStock += list[i].originalStock;
    }
    return atOriginalStock;
}

export function somOfitemsBought(total, tvs) {
    return total + tvs.originalStock;
}

export function amountBoughtt(list) {
    const amountStock = list.reduce(somOfitemsBought, 0);
return amountStock;

}

export function jetToBeSold(bought, sold) {
    return bought - sold;
}

// ik kan ook 1 parameter gebruiken omdat ik beide waardes uit dezelfde lijst kan halen.