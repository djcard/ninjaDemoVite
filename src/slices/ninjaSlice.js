import { createSlice } from '@reduxjs/toolkit'

export const ninjaSlice = createSlice({
  name: 'ninja',
  initialState: {apSet:1},
  reducers: {
    updateNinja( state, action ) {
        Object.keys(action.payload).forEach((item)=>{
          state[item]=action.payload[item]
        })
    },
  },
})

// Action creators are generated for each case reducer function
export const { updateNinja } = ninjaSlice.actions

export default ninjaSlice.reducer