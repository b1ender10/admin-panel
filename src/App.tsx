import Home from "./pages/Home/Home"
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom"
import Users from "./pages/Users/Users"
import Navbar from "./components/Navbar/Navbar"
import Footer from "./components/Footer/Footer"
import Menu from "./components/Menu/Menu"
import Login from "./pages/Login/Login"
import "./styles/global.scss"
import Products from "./pages/Products/Products"
import User from "./pages/User/User"
import Product from "./pages/Product/Product"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

const queryClient = new QueryClient();

const Layout = () => {
  return(
    <div className="main">
      <Navbar/>
      <div className="container">
        <div className="menuContainer">
          <Menu/>
        </div>
        <div className="contentContainer">
          <QueryClientProvider client={queryClient}>
            <Outlet/>
          </QueryClientProvider>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children: [
      {
        path: "/",
        element: <Home/>
      },
      {
        path: "/users",
        element: <Users/>
      },
      {
        path: "/products",
        element: <Products/>
      },
      {
        path: "/users/:id",
        element: <User/>
      },
      {
        path: "/products/:id",
        element: <Product/>
      },
    ]
  },
  {
    path: "/login",
    element: <Login/>
  }
])


function App() {
  return (
    <RouterProvider router={router}>
    </RouterProvider>
  )
}

export default App
