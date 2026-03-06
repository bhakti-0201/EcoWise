import React, { useState,useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import './CSS/LoginSignup.css'

const LoginSignup = () => {
  let navigate = useNavigate();
  function navigateToAdminDash(){
      navigate("/adminDash")
  }




  const [state,setState] = useState("Login");
  const [formData,setFormData] =useState({
    username:"",
    password:"",
    email:"",
    isAdmin:true
  })

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  useEffect(() => {
    
  if(localStorage.getItem('auth-token')){
    navigateToAdminDash()
  }
      }, []);

  const changeHandler = (e)=>{
    setFormData({...formData,[e.target.name]:e.target.value});
  };

  const validateForm = () => {
    
    if (state === 'Sign Up' && !formData.username) {
      return 'Username is required';
    }
    
    if (!formData.email) {
      return 'Email is required';
    }
    
    if (!formData.password) {
      return 'Password is required';
    }
    
    return null;
  };

  const login = async() =>{
    console.log("Login Function is Executed",formData);
    const errorMsg = validateForm();
    if (errorMsg) {
      setError(errorMsg);
      return;
    }
    setError(''); 

  setLoading(true);
  try{
    let responseData;
      await fetch('http://localhost:5000/login',{
        method:'POST',
        headers:{
          Accept:'application/json',
          'Content-Type': 'application/json',
        },

        body:JSON.stringify(formData),
      }).then((response)=>response.json()).then((data)=>responseData=data)

      if(responseData.success){
        localStorage.setItem('auth-token',responseData.token);
        window.location.replace("/adminDash");
      }
      else{
        alert(responseData.errors);
    }
  }catch (error){
      alert('An error occurred. Please try again.');
        console.error(error);
    } finally {
        setLoading(false);
    }
  };

  console.log("Login Function is Executed",formData);


  const signup = async() =>{
    console.log("Signup function is executed",formData);

      const errorMsg = validateForm();
      // If there is a validation error, set error state and return
      if (errorMsg) {
        setError(errorMsg);
        return;
      }
      setError(''); // Clear any previous errors
      setLoading(true); 

      try {
        let responseData;
        await fetch('http://localhost:5000/signup',{
        method:'POST',
        headers:{
          Accept:'application/json',
          'Content-Type': 'application/json'

        },
        body:JSON.stringify(formData),
      }).then((response)=>response.json()).then((data)=>responseData=data)

      if(responseData.success){
        console.log(responseData);
        localStorage.setItem('auth-token',responseData.token);
        window.location.replace("/adminDash");
      }
      else{
        console.log(responseData);
        alert(responseData.errors)
    }
      } catch (error) {
        alert('An error occurred. Please try again.');
        console.error(error);
      }finally{
        setLoading(false);
      }
    
  };


  return (
    <div className='loginsignup'>
      <div className='loginsignup-container'>
        <h1>{state}</h1>
        {error && <p className="error-message">{error}</p>}
        <div className="loginsignup-fields">
          {state==="Sign Up"?<input name='username' value={formData.username} onChange={changeHandler} type='text' placeholder='Name'/>:<></>} 
          <input name='email' value={formData.email} onChange={changeHandler} type='email' placeholder='Email Address'/>
          <input name='password' value={formData.password} onChange={changeHandler} type='password' placeholder='Password'/>
        </div>

        <button onClick={()=>{state==="Login"?login():signup()}} disabled={loading}>
            {loading ? 'Processing...' : 'Continue'}
        </button>

        {state==="Sign Up"?<p className='loginsignup-login'>Already have an account? <span onClick={()=>{setState("Login")}}>Login Here</span></p>:
          <p className='loginsignup-login'>
            Create an account? 
            <span onClick={()=>{setState("Sign Up")}}>Click Here</span>
          </p>
        }
      </div>
    </div>
  );
};

        
        

export default LoginSignup
