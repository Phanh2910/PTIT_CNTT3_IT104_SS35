import type { RootState } from '@reduxjs/toolkit/query'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { User } from '../utils/types'
import { addUser, deleteUser } from '../store/slices/userSlice'

export default function UserManager() {
    const users = useSelector((state:any)=>
        state.user.user)
    const [user,setUser] = useState({
        id:Math.floor(Math.random()*9999),
        name:''
    });
    const handleChange = (e:React.ChangeEvent<HTMLInputElement>)=>{
        setUser({...user,name:e.target.value})
    }
    const dispatch = useDispatch()
    const handleClick = ()=>{
        dispatch(addUser(user))
    }

  return (
    <div>
        <h1>danh sách người dùng</h1>
        <input onChange={handleChange} type="text" />
        <button onClick={handleClick}>thêm người dùng</button>
        {users.map((item:User)=>{
            return <ol key={item.id}>
                <li>{item.name} <button onClick={()=>dispatch(deleteUser(item.id))}>Xóa</button></li>
            </ol>
        })}
    </div>
  )
}
