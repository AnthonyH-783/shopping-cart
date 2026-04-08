import {createBrowserRouter} from "react-router-dom";
import Shop from "../pages/Shop";
import Cart from "../pages/Cart";
import Home from "../pages/Home";
import ErrorPage from "../pages/ErrorPage";

const router = createBrowserRouter([
    {
        path:"/",
        element: <Home/>,
        errorElement: <ErrorPage/>,
        children: [
            {
                index: true,
                element: <h1>Home</h1>
            },
            {
                path:"shop",
                element: <Shop/>
            },
            {
                path:"cart",
                element: <Cart/>
            },
        
        ]
    }
]);

export default router;