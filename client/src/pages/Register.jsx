import { useState } from "react";
import registerImage from '../images/about.png';
export const Register =() =>{

const[ user , setUser] = useState({
    username:"",
    email:"",
    phone:"",
    password:"",

});

//handle the data send by user
const handleInput = (e) =>{
    console.log(e);
    let name = e.target.name;
    let value = e.target.value;
    setUser({
         ...user,
         [name]: value,
    });
};
  
//handle the form submission
const handleSubmit = async (e) =>{
    e.preventDefault();
    console.log(user);

    try {
       const response = await  fetch(`http://localhost:3080/api/auth/register/`, {
      method:"POST",
      headers:{
         "Content-Type" :  "application/json",
      },
      body: JSON.stringify(user)
    });
 
    if(response.ok){
      alert("Registration Successful");
      setUser({
     username:"",
    email:"",
    phone:"",
    password:"",
        
    });

      
    }
    console.log(response);
    } catch (error) {
      console.log( "register" , error);
    }

   
};

  return <>
  <section>

    <main>

        <div className="section-registration">
         <div className="container grid grid-two-cols">
  
   

        {/* <img src="../images/register.png" alt ="your internet is slow" 
          width="400" height="500"
        /> */}
         <img
          src={registerImage} // Use the imported image variable here
          alt="coding buddies"
        width="100%"
                height="850"
        /> 
    

{/* registration form code */}
<div className="registration-form">
    <h1 className="main-heading mb-3">Registration From</h1>
<br/>
<form onSubmit={handleSubmit}>

    <div>
        <label htmlFor ="username">username</label>
        <input type="text" 
        name="username" 
        placeholder="username"
        id="username"
        required
        autoComplete="off"
        value ={user.username}
       onChange={handleInput}
        />
    </div>

      <div>
        <label htmlFor ="email">Email</label>
        <input
         type="email" 
        name="email" 
        placeholder="enter your email"
        id="email"
        required
        autoComplete="off"
              value ={user.email}
       onChange={handleInput}
        />
    </div>

      <div>
        <label htmlFor ="phone">Phone</label>
        <input
         type="number"  
        name="phone" 
        placeholder="phone number"
        id="phone"
        required
        autoComplete="off"
              value ={user.phone}
       onChange={handleInput}
        />
    </div>

      <div>
        <label htmlFor ="username">Password</label>
        <input 
        type="password"  
        name="password"  
        placeholder="enter password"
        id="password"
        required
        autoComplete="off"
              value ={user.password}
       onChange={handleInput}
        />
    </div>

   <br/>

   <button type="submit" className="btn btn-submit">Register Now</button>

          </form>
        </div>
         </div>
        </div>
    </main>
  </section>
  
  
  </>
};