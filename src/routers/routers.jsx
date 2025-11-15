import { createBrowserRouter } from "react-router-dom";
import Navbar from "../components/NavBar";
import ArticlesPage from "../components/Articles";
import CollegesPage from "../components/colleges";
import ContactPage from "../components/contact";
import AboutPage from "../components/About";
import Layout from "../components/layout/layout";
import Home from "../components/home/home";



const router = createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
           {
        path: "/",
        element: <Home/>
      },
            {
        path: "/articles",
        element: <ArticlesPage/>
      },
      {
        path: "/colleges",
        element: <CollegesPage/>,
      },
      {
        path: "/contact",
        element: <ContactPage/>
      },
       {
        path: "/about",
        element: <AboutPage/>
      },
     
    
        ]
    },
    
])

export default router;