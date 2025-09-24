import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { random } from '../store/slices/randomSlice'

export default function Ex02() {
    const list = useSelector((state: any) => state.randomList.value)
    const dispatch = useDispatch()
  return (
    <div>
      <h2>List number: {JSON.stringify(list)}</h2>
      <button onClick={() => dispatch(random())}>Random number</button>
    </div>
  )
}