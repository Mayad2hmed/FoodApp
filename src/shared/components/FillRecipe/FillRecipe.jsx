import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../../context/AuthContextObject'
import LoginRequiredModal from '../LoginRequiredModal/LoginRequiredModal'

export default function FillRecipe() {
  const navigate = useNavigate()
  const { loginData } = useContext(AuthContext)
  const [showLoginModal, setShowLoginModal] = useState(false)

  const handleAdd = () => {
    // الزائر بيتطلب منه يسجل الأول
    if (!loginData) {
      setShowLoginModal(true)
      return
    }
    navigate('/dashboard/receipe-data')
  }

  return (
    <div>
      <div className="recipes-datails d-flex flex-wrap gap-3 justify-content-between align-items-center p-3 p-md-4 m-3">
        <div className="caption">
          <h3>Recipe Table Details</h3>
          <p>You can check all details</p>
        </div>
        <button className="btn btn-resipe text-white" onClick={handleAdd}>
          Add New Item
        </button>
      </div>
      <LoginRequiredModal
        show={showLoginModal}
        handleClose={() => setShowLoginModal(false)}
      />
    </div>
  )
}
