import { StrictMode } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App'
import { createRoot } from 'react-dom/client'
import './index.css'
import { postsAction, postsLoader } from './loaders/postsLoader'
import CartPage from './Cart';
import StorePage from './StorePage';
import Blog from './Blog'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    loader: postsLoader,
    action: postsAction,
    children: [
      { index: true, element: <StorePage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'blog', element: <Blog />, action: postsAction, loader: postsLoader },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
