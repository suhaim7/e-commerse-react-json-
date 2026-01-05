import React, { useState } from 'react';
import './register.css';
import { Link } from 'react-router-dom'; // Only if you're using React Router


const Register = () => {
    
    const [regForm,setRegForm] = useState(
      {
        name:'',
        email:'',
        password:'',
        confirmPassword:'',

      }
    );

    const handleEvent = (e) => {
         const {name,value} = e.target ;

           setRegForm(prev => ({
            ...prev,
            [name]:value,


           }))
            
    };
   const [error,setError] = useState('');

    const formSubmit = async (e) => {
      
        e.preventDefault();

        if(regForm.password !== regForm.confirmPassword){
          setError("password not match ");
          return
        };




      const resUsers = await fetch('http://localhost:3001/users');
      const users = await resUsers.json();

      const userId = users.map(user => (
        user.id
      )).filter(id => !isNaN(id))
;
       const nextId = userId.length > 0 ? Math.max(...userId) + 1 : 1
    
    

        const userData = {
          id:nextId,

          name:regForm.name,
          email:regForm.email,
          password:regForm.password,

        };
        const res = await fetch('http://localhost:3001/users',{
          method:'POST',
          headers:{'content-type':'application/json'},
          body:JSON.stringify(userData)

          
        });
        if(res.ok){
         alert('Successfully registered');

          
        }
        else{
          alert('Failed to register');

        }
        

    }





  return (
    <div className="register-page">
      <form className="register-form" onSubmit={formSubmit }>
        <h2>Register</h2>

        <input type="text" placeholder="Name" name="name" onChange={handleEvent} />
        <input type="email" placeholder="Email" name="email" onChange={handleEvent}/>
        <input type="password" placeholder="Password" name="password" onChange={handleEvent}/>
        <input type="password" placeholder="Confirm Password" name="confirmPassword" onChange={handleEvent}/>

        <button type="submit">Sign Up</button>

        {/* Login Redirect */}
        <p className="login-text">
          Already have an account?{' '}
          <Link to="/login" className="login-link">Login</Link>
        </p>

          {error && <p style={{ color: 'salmon', fontSize: '14px', marginTop: '10px' }}>{error}</p>}
      </form>
    </div>
  );
};

export default Register;
