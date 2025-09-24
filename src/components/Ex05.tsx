import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { DollarCircleOutlined, FileOutlined, LeftOutlined, LineChartOutlined, RadarChartOutlined, RightOutlined, UserOutlined } from '@ant-design/icons'
import { changeMenu } from '../store/slices/menuSlice'

export default function Ex05() {
  const menu = useSelector((state: any) => state.menu)
  const dispatch = useDispatch()
  return (
    <div>
      <nav>
        <ul className='flex flex-col gap-3 bg-[#041433] p-2'>
          <li className='flex gap-2 text-white'><RadarChartOutlined className='text-[18px]'/>{menu.value === "full" ? <span>Bảng điều khiển</span> : <></>}</li>
          <li className='flex gap-2 text-white'><UserOutlined className='text-[18px]'/>{menu.value === "full" ? <span>Tài khoản</span> : <></>}</li>
          <li className='flex gap-2 text-white'><DollarCircleOutlined className='text-[18px]'/>{menu.value === "full" ? <span>Tài sản</span> : <></>}</li>
          <li className='flex gap-2 text-white'><LineChartOutlined className='text-[18px]'/>{menu.value === "full" ? <span>Thống kê</span> : <></>}</li>
          <li className='flex gap-2 text-white'><FileOutlined className='text-[18px]'/>{menu.value === "full" ? <span>Tài liệu</span> : <></>}</li>
          <li className='flex gap-2 text-white cursor-pointer' onClick={() => dispatch(changeMenu())}>{menu.value === "full" ? <div>
            <LeftOutlined className='text-[18px]'/> <span>Thu gọn</span>
          </div> : <RightOutlined className='text-[18px]'/>}</li>
        </ul>
      </nav>
    </div>
  )
}