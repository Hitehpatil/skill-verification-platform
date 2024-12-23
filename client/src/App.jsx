

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { FeedBack } from "./pages/FeedBack";
import { Test } from "./pages/test";
import { Navbar } from "./components/navbar";
import { Error } from "./pages/Error";
import Quiz from "./pages/Quiz";
import { Result } from "./pages/result";
import { Footer } from "./components/Footer";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AdminLayout } from "./components/layouts/admin-layout";
import { AdminUsers } from "./pages/Admin-users";
import { Profile} from "./pages/Profile";
import { Setting} from "./pages/Setting";
import { Adminfeedback } from "./pages/Admin-feedback";



const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/quiz/testId" element={<Quiz />} />
          <Route path="/result" element={<Result />} />
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="users" element={<AdminUsers />} /> {/* Updated path */}
            <Route path="feedback" element={<Adminfeedback />} />
          </Route>

          {/* Protected Routes */}
          <Route
            path="/test"
            element={
              <ProtectedRoute>
                <Test />
              </ProtectedRoute>
            }
          />

      
           
 <Route
            path="/quiz/:quizId"
            element={
              <ProtectedRoute>
                <Quiz />
              </ProtectedRoute>
            }
          />

          <Route
            path="/feedback"
            element={
              <ProtectedRoute>
                <FeedBack />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                < Profile />
              </ProtectedRoute>
            }
          />
             
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                < Setting />
              </ProtectedRoute>
            }
          />

          {/* Fallback Route */}
          <Route path="*" element={<Error />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;


