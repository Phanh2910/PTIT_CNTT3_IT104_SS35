import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { changeTheme } from '../store/slices/themeSlice'

export default function Ex03() {
    const mode = useSelector((state: any) => state.theme)
    const dispatch = useDispatch()
  return (
    <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '150px',
        height: '120px',
        backgroundColor: mode.value === 'light' ? '#f3f3f3' : '#333'
    }}>
      <div>
        <button onClick={() => dispatch(changeTheme())}>{mode.value === 'light' ? 'light' : 'dark'}</button>
      </div>
    </div>
  )
}