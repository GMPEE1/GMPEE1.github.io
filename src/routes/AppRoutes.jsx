import Alayout from '@/layout/Alayout'
import Layout from '@/layout/Layout'
import AdminDashboard from '@/page/admin/AdminDashboard'
import Login_Register from '@/page/auth/Login_Register'
import Home from '@/page/User/Home'
import Hotel from '@/page/User/Hotel'
import React from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  {path:"/",
    element:<Layout/>,
    children:[
      {index:"true",element:<Home/>},
      {path:"Hotel",element:<Hotel/>}
    ]
  },
  {path:"/",
    children:[
      {path:"Login_Register",element:<Login_Register/>},
    ]
  },
  {path:"/admin",
    element:<Alayout/>,
    children:[
      {index:"true",element:<AdminDashboard/>}
    ]

  }
])

const AppRoutes = () => {
  return (
    <div>
        <RouterProvider router={router}/>
    </div>
  )
}

export default AppRoutes