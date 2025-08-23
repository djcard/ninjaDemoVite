import { createSlice } from '@reduxjs/toolkit'

export const foundationSlice = createSlice({
  name: 'appSettings',
  initialState: {apSet:1},
  reducers: {
    updateAppSettings( state, action ) {
        Object.keys(action.payload).forEach((item)=>{
          state[item]=action.payload[item]
        })
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateAppSettings } = foundationSlice.actions

export default foundationSlice.reducer