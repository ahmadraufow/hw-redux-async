import React, { useEffect, useState } from 'react'
import type { RootState } from './store/store'
import { useDispatch, useSelector } from 'react-redux'
import { GetData,DeleteData, changeStatus } from './reducers/redux'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import "./App.css"
import Switch from '@mui/material/Switch';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

import {  Modal } from 'antd';

const App = () => {
  
   const {data} = useSelector((state: RootState) => state.todo)
  const dispatch = useDispatch()
  useEffect(()=>{dispatch(GetData())},[])
  const [isModalOpen, setIsModalOpen] = useState(false);
 

  const showModal = () => {
    setIsModalOpen(true);



  const handleCancel = () => {
    setIsModalOpen(false);
  };

  
  return (
    <div> <br />
      <div className='max-w-6xl m-auto flex gap-4'>
        <Button onClick={showModal} variant='outlined' color='primary'>Add user</Button>
     <TextField onChange={(e)=>dispatch(GetData(e.target.value))} label="Search"/>
       <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
  >
    <MenuItem value="all">All</MenuItem>
    <MenuItem value="active">active</MenuItem>
    <MenuItem value="inactive">active</MenuItem>
  </Select>

      </div> <br />
    <div className='flex max-w-6xl m-auto justify-around gap-10 flex-wrap'>
      {
        data.map((el)=>{
          return <div className='p-10 bg-white shadow-2xl rounded-3xl'>
          <img className='w-[120px] h-[120px] rounded-full' src={el.img} alt="" /> <br />
          <h1><b>{el.name}</b></h1> <br />
      <span className={`${ el.status ?"text-green-500" : "text-red-600"}`}>{ el.status ?"Active" : "Inactive"}</span> <br /><br />
      <div className='flex gap-4'>
    <Button onClick={()=>dispatch(DeleteData(el.id))} variant="outlined" color='error'>delete</Button>
    <Switch checked={el.status} onChange={()=>dispatch(changeStatus({...el,status:!el.status}))}/>
    </div>
          
        
        </div>})
      }

      
    </div>



       

 
    </div>
  )
}
}
export default App
