import { configureStore } from '@reduxjs/toolkit';
//import foundationReducer from './slices/foundationSlice';
import  {rootReducer}  from './slices';

export const store = configureStore({
  reducer:rootReducer
})
store.components={};