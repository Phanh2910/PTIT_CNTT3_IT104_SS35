import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement, reset } from '../store/slices/counterSlice';

export default function Ex01() {
    const dispatch = useDispatch();
    const data = useSelector((state:any)=>state.counter)

    const handleClick = (type:string)=>{
        if(type === 'increment'){
            dispatch(increment(1))
        }
        if(type === 'decrement'){
            dispatch(decrement(1))
        }
        if(type === 'reset'){
            dispatch(reset(0))
        }
    }
    
  return (
    <div>
      <h1>{data}</h1>
      <button onClick={()=>handleClick('increment')}>increment</button>
      <button onClick={()=>handleClick('decrement')}>decrement</button>
      <button onClick={()=>handleClick('reset')}>reset</button>
    </div>
  )
}
