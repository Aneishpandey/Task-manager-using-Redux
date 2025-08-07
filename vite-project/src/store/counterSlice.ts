import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface counterState {
    value: number
    isloading: boolean
}

const initialState:counterState = {
    value: 0,
    isloading: false,
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment : (state) => {
            state.value += 1;
        }, 
        decrement : (state) => {
            state.value -= 1;
        },
        incrementByAmount : (state, action: PayloadAction<number>) => {
            state.value = action.payload
        }, 
        reset : (state) => {
            state.value = 0;
        }, 
        setLoading: (state, action:PayloadAction<boolean>) => {
            state.isloading = action.payload
        },
    }
})

export const { increment, decrement, incrementByAmount, reset, setLoading} = counterSlice.actions;

export default counterSlice.reducer
