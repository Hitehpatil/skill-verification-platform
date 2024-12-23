import { NavLink, Outlet } from "react-router-dom";
import { FaUserTie } from "react-icons/fa";
import { FaClipboardCheck } from "react-icons/fa";
import { FaHome } from "react-icons/fa";
export const AdminLayout = () =>{

    return <>
    <header>
        <div className="containers">
           <div className="navbar-container">
            <div className="navbar-links">
                 <ul>
                <li> <NavLink to ="/admin/users"> <FaUserTie />
                        users</NavLink>
                </li>
                <li> <NavLink to ="/admin/feedback"> <FaClipboardCheck />
                Feedbacks</NavLink>
                </li>
                <li> <NavLink to ="/"><FaHome />
                Home</NavLink>
                </li>
               
            </ul>
            </div>
           </div>
        </div>
    </header>
    <Outlet/>
    </>
};