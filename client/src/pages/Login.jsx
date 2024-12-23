
// // src/pages/login.jsx
// import { useState } from "react";
// import { useAuth } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';

// export const Login = () => {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [error, setError] = useState('');
  
//   const [loginData, setLoginData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleInput = (e) => {
//     const { name, value } = e.target;
//     setLoginData({
//       ...loginData,
//       [name]: value,
//     });
//     // Clear any previous errors when user starts typing
//     setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const result = await login(loginData);
    
//     if (result.success) {
//             alert("login Successful!!!");

//       navigate('/');

//     }
//     //  else if (result.user.isAdmin) {
//     //     navigate('/admin');
//     //   }
//        else {
//       setError(result.error || 'Login failed');
//     }
//   };

//   return (
//     <section>
//       <main>
//         <div className="section-registration">
//           <div className="container grid grid-two-cols">
//             <div className="registration-image">
//               <img src="../images/register.png" alt="your internet is slow" width="400" height="500" />
//             </div>

//             <div className="registration-form">
//               <h1 className="main-heading mb-3">Login Form</h1>
//               {error && <div className="error-message" style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
//               <br />
//               <form onSubmit={handleSubmit}>
//                 <div>
//                   <label htmlFor="email">Email</label>
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="enter your email"
//                     id="email"
//                     required
//                     autoComplete="off"
//                     value={loginData.email}
//                     onChange={handleInput}
//                   />
//                 </div>

//                 <div>
//                   <label htmlFor="password">Password</label>
//                   <input
//                     type="password"
//                     name="password"
//                     placeholder="enter password"
//                     id="password"
//                     required
//                     autoComplete="off"
//                     value={loginData.password}
//                     onChange={handleInput}
//                   />
//                 </div>

//                 <br />
//                 <button type="submit" className="btn btn-submit">
//                   Login Now
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </main>
//     </section>
//   );
// };
import { useState } from "react";
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import registerImage from '../images/register.png'; // Correctly import the image

export const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState('');

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setLoginData({
      ...loginData,
      [name]: value,
    });
    // Clear any previous errors when user starts typing
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(loginData);

    if (result.success) {
      alert("Login Successful!!!");
      navigate('/');
    } else {
      setError(result.error || 'Login failed');
    }
  };

  return (
    <section>
      <main>
        <div className="section-registration">
          <div className="container grid grid-two-cols">
            {/* Updated image with correct import */}
            <div className="registration-image">
              <img
                src={registerImage} // Use the imported image here
                alt="Register"
                width="400"
                height="500"
              />
            </div>

            <div className="registration-form">
              <h1 className="main-heading mb-3">Login Form</h1>
              {error && (
                <div className="error-message" style={{ color: 'red', marginBottom: '1rem' }}>
                  {error}
                </div>
              )}
              <br />
              <form onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    id="email"
                    required
                    autoComplete="off"
                    value={loginData.email}
                    onChange={handleInput}
                  />
                </div>

                <div>
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    id="password"
                    required
                    autoComplete="off"
                    value={loginData.password}
                    onChange={handleInput}
                  />
                </div>

                <br />
                <button type="submit" className="btn btn-submit">
                  Login Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </section>
  );
};
