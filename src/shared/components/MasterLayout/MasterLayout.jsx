import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from '../SideBar/SideBar'
import Navbar from '../Navbar/Navbar'

export default function MasterLayout() {
  // على الشاشات الصغيرة الـ Sidebar بيفتح فوق المحتوى بزرار في الـ Navbar
  const [toggled, setToggled] = useState(false)

  return (
    <div className="d-flex vh-100">
      <SideBar toggled={toggled} setToggled={setToggled} />
      <div className="flex-grow-1 overflow-auto" style={{ minWidth: 0 }}>
        <Navbar onMenuClick={() => setToggled(true)} />
        <Outlet />
      </div>
    </div>
  )
}
