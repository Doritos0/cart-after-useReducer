import { createContext, useReducer } from "react";
import { cartReducer, cartInitalState } from "../reducers/cart";


//1. Crear el contexto
export const CartContext = createContext()

function useCartReducer (){
     const [state, dispatch] = useReducer(cartReducer, cartInitalState)

    const addToCart = product => dispatch({
        type: 'ADD_TO_CART',
        payload: product
    })

    const RemoveFromCart = product => dispatch ({
        type: 'REMOVE_FROM_CART',
        payload: product
    })

    const clearCart = () => dispatch({
        type: 'CLEAR_CART'
    })

    return { state, addToCart, RemoveFromCart, clearCart }
}

//2. Crear el provider para proveer el contexto

export function CartProvider ({ children }) {

    const { state, addToCart, RemoveFromCart, clearCart } = useCartReducer()

    return(
        <CartContext.Provider value={{
            cart: state,
            addToCart,
            clearCart,
            RemoveFromCart
        }}>
            {children}
        </CartContext.Provider>
    )
}


