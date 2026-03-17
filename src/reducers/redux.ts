import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
let api = "https://696620f9f6de16bde44c4f76.mockapi.io/users"
import axios from "axios"
export interface Data {
id:number,
name:string,
img:string,
status:boolean
}

interface State {
  data: Data[]
}

const initialState: State = {
  data: []
}
export const GetData = createAsyncThunk("todo/GetData",async(value)=>{
    try {
      if(value){
        const {data}  = await axios.get(`${api}?name=${value}`)
        return data
      }
        const {data}  = await axios.get(api)
        return data
    } catch (error) {
        
    }
})

export const DeleteData = createAsyncThunk("todo/DeleteData",async(id:number,{dispatch})=>{
    try {
     await axios.delete(`${api}/${id}`)
        dispatch(GetData())
    } catch (error) {
        
    }
})

export const changeStatus = createAsyncThunk("todo/changeStatus",async(obj,{dispatch})=>{
    try {
     await axios.put(`${api}/${obj.id}`,obj)
        dispatch(GetData())
    } catch (error) {
        
    }
})

export const counterSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: { },
  extraReducers:(builder)=>{
    builder.addCase(GetData.pending,(state,action)=>{
        console.log("pending")
    })
     .addCase(GetData.fulfilled, (state, action) => {
      state.data = action.payload
    })
  }

})

export const {} = counterSlice.actions

export default counterSlice.reducer