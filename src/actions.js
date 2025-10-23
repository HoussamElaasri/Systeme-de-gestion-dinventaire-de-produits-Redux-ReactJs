export const ajouter = (produit)=>{
    return {type:"ajouter",payload:produit}
}

export const modifier = (produit)=>{
    return {type:"modifier",payload:produit}
}

export const supprimer = (produit)=>{
    return {type:"supprimer",payload:produit}
}