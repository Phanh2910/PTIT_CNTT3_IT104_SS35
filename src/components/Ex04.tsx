import { useDispatch, useSelector } from 'react-redux'
import { changeStatus } from '../store/slices/statusSlice'

export default function Ex04() {
    const status = useSelector((state: any) => state.status)
    const dispatch = useDispatch()
  return (
    <div>
      <button onClick={() => dispatch(changeStatus())}>{status.value === "list" ? "List mode" : "Grid mode"}</button>
      <div style={{
        width: "400px",
        display: 'flex',
        flexDirection: status.value === "list" ? 'column' : undefined,
        gap: "10px",
        marginTop: '20px'
      }}>
        {[...Array(4)].map((_, index) => (
            <div key={index} style={{
                width: '100%',
                backgroundColor: "#ef4444",
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '10px'
            }}>{index + 1}</div>
        ))}
      </div>
    </div>
  )
}