import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import logo from '../../../assets/images/logo.png'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import axios from 'axios'
import  { AuthContext } from '../../../context/AuthContextObject'
export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  
  let{saveLogingData}=useContext(AuthContext)
  let{register,formState:{errors},handleSubmit}=useForm()
  let navigate=useNavigate()
  const onSubmit=async(data)=>{
    try {
      let response= await axios.post('https://upskilling-egypt.com:3006/api/v1/Users/Login',data)
      localStorage.setItem('token',response.data.token)
      saveLogingData()
      toast.success('success log in')
      navigate('/dashboard')
      
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong',{
        position:'top-center',
        autoClose:4000,
        theme:'colored'
      });
      
    }
  }
  return (
   <>
   <div className="auth-container bg-success ">
    <div className="container-fluid bg-overlay">
      <div className="row min-vh-100 py-4 justify-content-center align-items-center">
        <div className="col-11 col-sm-10 col-md-7 col-lg-5 bg-white p-3 p-md-4 rounded-3">
           <div className="form-container ">
            <div className="logo-container text-center " >
              <img className='w-50' src={logo} alt=''></img>
            </div>
            <div className='title'>
                <h2>Log In</h2>
                <p className='text-muted'>Welcome Back! Please enter your details</p>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
            <div className="input-group mb-3">
  <span className="input-group-text" id="basic-addon1"><i className="fa-solid fa-mobile" aria-hidden="true"></i></span>
  <input type="text"{...register('email',
    {
      required:'email is required',
    pattern:{
      value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message:'should be valid mail'

    }
      
    }
  )}
   className="form-control" placeholder="Enter Your Email" aria-label="email" aria-describedby="basic-addon1"/>
  { errors.email&& <div className='alert alert-danger p-2'>{errors.email.message}</div>}
</div>
<div className="input-group mb-3">
  <span className="input-group-text" id="basic-addon1"><i className="fa-solid fa-lock" aria-hidden="true"></i></span>
  <input type={showPassword ? 'text' : 'password'}{...register('password',
     {
      required:'password is required',
      
    }
  )}
  className="form-control" placeholder="Password" aria-label="password" aria-describedby="basic-addon1"/>
   <span className="input-group-text"
                      id="basic-addon1"
                      style={{ cursor: "pointer" }}
                      onClick={() => setShowPassword(!showPassword)}>
                         <i
          className={`fa ${showPassword ? "fa-eye-slash" : "fa-eye"}`} 
          aria-hidden="true"
        ></i>
                             </span>
   { errors.password&& <div className='alert alert-danger p-2'>{errors.password.message}</div>}

</div>
<div className='links d-flex justify-content-between my-2'>
  <Link to="/register" className='text-black text-decoration-none'>Register Now?</Link>
    <Link to="/forget-pass" className='text-success text-decoration-none'>Forgot Password?</Link>

</div>
    <button className='btn  btn-submit w-100'>Login</button>

</form>
           </div>
        </div>
      </div>

    </div>
   </div>
   </>
  )
}
