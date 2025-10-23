const initialState = {
    produits:[{
        id:1,nom:"test",prix:0,quantite:0
    }]
}



export const reducer = (state=initialState,action)=>{
    switch (action.type) {
        case "ajouter":
        return {...state,produits:[...state.produits,action.payload]}

        case "supprimer":
        return {...state,produits:[...state.produits.filter(p=>p.id!==parseInt(action.payload))]}
      case "modifier":
      return {...state,produits: state.produits.map((p) =>p.id === action.payload.id ? { ...p, ...action.payload } : p),};

        default:
           return state
    }
    
}