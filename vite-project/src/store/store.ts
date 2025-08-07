import { configureStore } from '@reduxjs/toolkit'
import counterReducer from "./counterSlice"
//configureStore is like settingup our warehouse with different sections . 
export const store = configureStore({
    reducer: {
        counter: counterReducer
    },
})
// typeScript knows the shape of your state. 
// A type that describes what your redux store looks like . 
export type RootState =  ReturnType<typeof store.getState>
// it is the type of dispatch function that your store uses . 
// TypeScript know what kind of actions you can dispatch
export type AppDispatch = typeof store.dispatch