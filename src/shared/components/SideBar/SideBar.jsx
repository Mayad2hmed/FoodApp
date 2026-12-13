import { useContext, useState } from 'react'
import { Sidebar, Menu, MenuItem } from 'react-pro-sidebar'
import { Link, useNavigate } from 'react-router-dom'
import logoSidebar from '../../../assets/images/logo-sidebar.png'
import ChangePass from '../../../AuthModule/component/ChangePass/ChangePass'
import { AuthContext } from '../../../context/AuthContextObject'

export default function SideBar({ toggled, setToggled }) {
  const { loginData, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const [showModal, setShowModal] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)

  const isLoggedIn = !!loginData
  const isAdmin = isLoggedIn && loginData.userGroup !== 'SystemUser'
  const isUser = isLoggedIn && loginData.userGroup === 'SystemUser'

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="sidebar-container">
      <Sidebar
        collapsed={isCollapsed}
        breakPoint="lg"
        toggled={toggled}
        onBackdropClick={() => setToggled(false)}
      >
        <Menu onClick={() => setToggled(false)}>
          <div className="img text-center py-4">
            <img
              className="w-75"
              onClick={() => setIsCollapsed(!isCollapsed)}
              src={logoSidebar}
              alt=""
            />
          </div>

          <MenuItem component={<Link to="/dashboard" />} icon={<i className="fa-regular fa-house"></i>}> Home</MenuItem>

          {isAdmin && (
            <MenuItem component={<Link to="/dashboard/users" />} icon={<i className="fa-solid fa-users"></i>}> Users </MenuItem>
          )}

          <MenuItem component={<Link to="/dashboard/recipes" />} icon={<i className="fa-solid fa-table"></i>}> Recipe </MenuItem>

          {isAdmin && (
            <MenuItem component={<Link to="/dashboard/categories" />} icon={<i className="fa-regular fa-calendar-days"></i>}> Categories </MenuItem>
          )}

          {isUser && (
            <MenuItem component={<Link to="/dashboard/favList" />} icon={<i className="fa-solid fa-heart"></i>}> Favorites </MenuItem>
          )}

          {isAdmin && (
            <MenuItem icon={<i className="fa-solid fa-unlock-keyhole"></i>} onClick={() => setShowModal(true)}> Change Password </MenuItem>
          )}

          {isLoggedIn ? (
            <MenuItem icon={<i className="fa-solid fa-right-from-bracket"></i>} onClick={handleLogout}> Logout </MenuItem>
          ) : (
            <>
              <MenuItem component={<Link to="/login" />} icon={<i className="fa-solid fa-right-to-bracket"></i>}> Login </MenuItem>
              <MenuItem component={<Link to="/register" />} icon={<i className="fa-solid fa-user-plus"></i>}> Register </MenuItem>
            </>
          )}
        </Menu>
      </Sidebar>

      {isAdmin && (
        <ChangePass show={showModal} handleClose={() => setShowModal(false)} />
      )}
    </div>
  )
}
