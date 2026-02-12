import { useState } from 'react'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import HomePage from '@Pages/Home.page'
import ProductsPage from '@Pages/Products.page'

const router = createBrowserRouter([
  {
    path: "/", 
    element: <HomePage />
  }, 
  {
    path: "/product-category", 
    element: <div>Product Category</div>
  }, 
  {
    path: "products", 
    element: <ProductsPage />
  }
])

function App(){
  return <RouterProvider router={router} /> 
}

export default App
