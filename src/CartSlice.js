import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
    name: "cart",
    initialState: [], 
    reducers: {
        addToCart: (state, action) => {
           let existingItem = state.find( item => item.name === action.payload.name)
            if(existingItem)
            {   existingItem.quantity += 1; //takes quantity 1 from the code below, 
            }
            else{
                let finalObject = {...action.payload,quantity:1};
                state.push(finalObject);
            }
        },
        incrementQuantity: (state, action) => {
            const targetName = typeof action.payload === "string" ? action.payload : action.payload?.name;
            const existingItem = state.find((item) => item.name === targetName);
            if (existingItem) {
                existingItem.quantity += 1;
            }
        },
        decrementQuantity: (state, action) => {
            const targetName = typeof action.payload === "string" ? action.payload : action.payload?.name;
            const existingItem = state.find((item) => item.name === targetName);
            if (!existingItem) return;
            if (existingItem.quantity > 1) {
                existingItem.quantity -= 1;
            } else {
                return state.filter((item) => item.name !== targetName);
            }
        },
        removeFromCart: (state, action) => {
            let itemindex = state.findIndex(
                (item) => item.name === action.payload.name
            );
            if (itemindex !== -1) {
                state.splice(itemindex, 1);
            }
        },
        clearCart: () => {
            return [];
        },
    }
});

export const {
    addToCart,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart,
} = cartSlice.actions; 

//Export the slice then imported by store 
export default cartSlice.reducer