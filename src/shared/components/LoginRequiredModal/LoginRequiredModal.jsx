import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'
import { useNavigate } from 'react-router-dom'

// بروميت بيظهر للزائر غير المسجل لما يحاول يضيف وصفة (أو يضيفها للمفضلة)
export default function LoginRequiredModal({ show, handleClose }) {
  const navigate = useNavigate()

  const go = (path) => {
    handleClose()
    navigate(path)
  }

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="fa-solid fa-lock text-success me-2"></i>
          Registration required
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="mb-0">
          You need to register first to add a recipe. If you already have an
          account, just log in.
        </p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="outline-success" onClick={() => go('/login')}>
          Login
        </Button>
        <Button variant="success" onClick={() => go('/register')}>
          Register
        </Button>
      </Modal.Footer>
    </Modal>
  )
}
