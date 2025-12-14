import { createContext, useContext, useReducer } from "react"

//creating the data layer
export const StateContext = createContext();

// wrap our app and provide the date to the layer
export const StateProvider = ({ reducer, initialState, children}) => {
    const [state, dispatch] = useReducer(reducer, initialState);
   return ( <StateContext.Provider value={[state, dispatch]}>
        {children}
    </StateContext.Provider>
   )
}

// pull data to the data layer
export const useStateValue = () => useContext(StateContext);