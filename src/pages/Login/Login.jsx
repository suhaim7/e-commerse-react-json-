import React, { useState } from 'react';
import './login.css'; // Reusing the same CSS file
import { Navigate, useNavigate, useOutletContext } from 'react-router-dom';

const Login = () => {

   const navigate = useNavigate();
   const {setLogged} = useOutletContext();


  const [logUserData,setLogUserData] = useState({
    email:'',
    password:'',

  });

  const handleChange = (e) => {
     const { name , value } = e.target;
     setLogUserData(prev => (
      {
        ...prev,
        [name]:value,


      }
     ))
     
  }
  
  const logSubmit = async (e) => {
    e.preventDefault();
    const  { email , password } = logUserData;

    const res = await fetch(`http://localhost:3001/users?email=${email}`);
    const users = await res.json();
    
    const user = users[0];

    

    try{
          if(user.password !== password){
            alert('password incorrect');
            

            return
          } 
          else{
            setLogged(true);
            alert('Login successfull');
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            

          
           

            navigate('/');


          }
    }catch(error){
        alert(error);

    }
    

  }
 
  
  return (
    <div className="register-page">
      <form className="register-form" onSubmit={logSubmit}>
        <h2>Login</h2>

        <input type="email" placeholder="Email" name="email" onChange={handleChange}  />
        <input type="password" placeholder="Password" name="password"  onChange={handleChange} />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
