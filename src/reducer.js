//here we define all the application level states and define actions to update that state.

export const initialState = {
    basket: [],
}

// Selector

export const getSubTotalOfBasket = (basket) => {
    return(basket?.reduce((amount,item) => Number(item.amount) + Number(amount), 0));
}

export default function reducer(state, action) {
    switch(action.type) {
        case 'ADD_TO_BASKET':
            return {
                ...state,
                basket:[...state.basket, action.item ]
            };
        case 'REMOVE_FROM_BASKET':
            const index = state.basket.findIndex((item) => item.id === action.id);
            let newBasket = [...state.basket];
            if(index=>0) {
                newBasket.splice(index,1);
            } else {
                console.warn(`Can't delete the product(id: ${action.id}), as it is not added`)
            }
            return {
                ...state,
                basket: newBasket,
            }
        default :
            return state;
    }
}