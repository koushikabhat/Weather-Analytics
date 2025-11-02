
import { Navigate } from "react-router-dom";


const protectedRoute = ({ children }) => {

    const token = localStorage.getItem("token");

    if(!token || token === "undefined"){
        return <Navigate to="/" replace />;
    }

   return children;
     
}

export default  protectedRoute;