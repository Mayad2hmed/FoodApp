import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../../../context/AuthContextObject'
import profileImg from '../../../assets/images/profile.png'

export default function Navbar({ onMenuClick }) {
  const { loginData } = useContext(AuthContext)

  return (
    <nav className="navbar bg-light px-3 py-2">
      <div className="container-fluid px-0 d-flex justify-content-between align-items-center">
        <button
          className="btn btn-outline-success d-lg-none"
          type="button"
          aria-label="Open menu"
          onClick={onMenuClick}
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        <div className="d-flex align-items-center gap-2 ms-auto">
          {loginData ? (
            <>
              <img src={profileImg} alt="" style={{ height: 32 }} />
              <span className="fw-semibold text-truncate" style={{ maxWidth: 160 }}>
                {loginData.userName}
              </span>
            </>
          ) : (
            <>
              <Link className="btn btn-link text-success text-decoration-none" to="/login">Login</Link>
              <Link className="btn btn-success btn-sm" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
