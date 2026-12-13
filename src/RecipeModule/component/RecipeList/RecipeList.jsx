import React, { useContext, useEffect } from 'react'
import LoginRequiredModal from '../../../shared/components/LoginRequiredModal/LoginRequiredModal'
import headerRecipe from '../../../assets/images/header-recipe.png'
import Header from '../../../shared/components/Header/Header'
import axios from 'axios'
import { useState } from 'react'
import NoData from '../../../shared/components/NoData/NoData'
import { useNavigate } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import DeleteConfirmation from '../../../shared/components/DeleteConfirmation/DeleteConfirmation'
import FillRecipe from '../../../shared/components/FillRecipe/FillRecipe'
import Dropdown from 'react-bootstrap/Dropdown';
import { AuthContext } from '../../../context/AuthContextObject'
import { toast } from 'react-toastify'
export default function RecipeList() {
    const{loginData}=useContext(AuthContext)
    const [showAddModal, setShowAddModal] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [loadError, setLoadError] = useState('');
    const isAdmin = !!loginData && loginData.userGroup !== 'SystemUser';
    const isUser = !!loginData && loginData.userGroup === 'SystemUser';
    const [selectedRecipeId, setSelectedRecipeId] = useState(null);
  
  let navigate=useNavigate()
    const[recipeId,setRecipeId]=useState(0)
    const[recipeName,setRecipeName]=useState('')
    const [show, setShow] = useState(false);
  
    const handleClose = () => setShow(false);
    const handleShow = (recipe) =>{
      setRecipeId(recipe.id);
      setRecipeName(recipe.name);
      setShow(true)
    }
    let addFav=async(id)=>{
     
           try {
            await axios.post('https://upskilling-egypt.com:3006/api/v1/userRecipe/',{
        recipeId: id  
      }, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })

     getAllRecipes()
         toast('Favorite Recipe Added Successfully ');
        
      

           } catch (error) {
                toast.error(error.response?.data?.message);
            
           }

    }
 
  const [RecipesList, setRecipesList] = useState([])
  const getAllRecipes = async () => {
    try {
      const token = localStorage.getItem('token')
      let response = await axios.get(
        'https://upskilling-egypt.com:3006/api/v1/Recipe/?pageSize=10&pageNumber=1',
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
      )
      setRecipesList(response.data.data || [])
      setLoadError('')
    } catch (error) {
      console.log(error);
      if (error.response?.status === 401 || error.response?.status === 403) {
        setLoadError('Please log in to see the recipes.')
      } else {
        setLoadError(error.response?.data?.message || 'Could not load recipes.')
      }
    }
  }
    const deleteRecipe=async (id)=>{
    try {
      await axios.delete(`https://upskilling-egypt.com:3006/api/v1/Recipe/${id}`,{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
    getAllRecipes()
    handleClose()
      
      
    } catch (error) {
      console.log(error);
      
    }}
  useEffect(() => {
    getAllRecipes()
  }, [])
  return (
    <div>
      {showAddModal && (
  <div className="modal fade show d-block" tabIndex="-1">
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">

        <div className="modal-header">
          <h5 className="modal-title">Confirm Add</h5>
          <button
            type="button"
            className="btn-close"
            onClick={() => setShowAddModal(false)}
          ></button>
        </div>

        <div className="modal-body">
          <p>Are you Sure Want to Add This Recipe</p>
        </div>

        <div className="modal-footer">
          <button
            className="btn btn-secondary"
            onClick={() => setShowAddModal(false)}
          >
            Cancel
          </button>

          <button
            className="btn btn-success"
            onClick={() => {
              addFav(selectedRecipeId);
              setShowAddModal(false);
            }}
          >
            Yes, Add
          </button>
        </div>

      </div>
    </div>
  </div>
)}

{showAddModal && <div className="modal-backdrop fade show"></div>}

      <Header title={
          <h4 className="m-0">
    <span className="text-white fw-bold">Recipes</span>{' '}
    <span className="textSpan fw-light">Items !</span>
  </h4>}
       description={'You can now add your items that any user can order it from the Application and you can edit'} imgUrl={headerRecipe}></Header>
{!isUser && <FillRecipe></FillRecipe>}
      <LoginRequiredModal show={showLoginModal} handleClose={() => setShowLoginModal(false)} />
      {loadError && <div className="alert alert-warning m-3">{loadError}</div>}
         <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <DeleteConfirmation deleteItem={'Recipe'} name={recipeName}></DeleteConfirmation>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-danger" onClick={()=>deleteRecipe(recipeId)}>
            Delete
          </Button>
          
        </Modal.Footer>
      </Modal>
      
        <div className="table-responsive">
      <table className="table align-middle">
          <thead>
            <tr>
             
              <th scope="col">Item Name</th>
              <th scope="col">Image</th>
              <th scope="col">Price</th>
              <th scope="col">Description</th>
              <th scope="col">Discount</th>
              <th scope="col">Category</th>
              <th></th>

            </tr>
          </thead>
          <tbody>
{RecipesList.length > 0 ? RecipesList.map(recipe =>


            <tr key={recipe.id}>
              
              <td scope='row'>{recipe.name}</td>
              <td>{recipe.imagePath && <img style={{ width: 80, maxWidth: '100%' }} alt={recipe.name} src={`https://upskilling-egypt.com:3006/${recipe.imagePath}`}></img>}</td>
              
              <td>{recipe.price}</td>
              <td>{recipe.description}</td>
              <td>20</td>
              <td>{recipe.category?.[0]?.name}</td>
              <td>
                {!isAdmin && (
                  <i
                    className="fa-solid fa-heart text-danger"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      if (!loginData) {
                        setShowLoginModal(true);
                        return;
                      }
                      setSelectedRecipeId(recipe.id);
                      setShowAddModal(true);
                    }}
                  ></i>
                )}
              </td>
               <td>
    
   
    <Dropdown align="end">
       {isAdmin &&
    <Dropdown.Toggle variant="light" className='border-0'>
      <i className='fa-solid fa-ellipsis'></i>
    </Dropdown.Toggle>}

    <Dropdown.Menu>
         {isAdmin && <Dropdown.Item>
          <i className="fa-solid fa-eye text-success me-2"></i>
        
      View
      </Dropdown.Item>}
      {isAdmin &&
      <Dropdown.Item onClick={() => navigate(`/dashboard/recipes/edit/${recipe.id}`)}>
        <i className='fa fa-edit text-success me-2'></i>
        Edit
      </Dropdown.Item>}
{isAdmin &&
      <Dropdown.Item onClick={()=>handleShow(recipe)}>
        <i className='fa fa-trash text-success me-2'></i>
        Delete
      </Dropdown.Item>}
    </Dropdown.Menu>
  </Dropdown>
  </td>
              
              
            </tr>


      
      ) : <tr><td colSpan={8}><NoData /></td></tr>}
          </tbody>
        </table>
      </div>
    </div>
    
  )
}
