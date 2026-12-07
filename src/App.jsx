import { lazy } from 'react'
import { createBrowserRouter, Navigate, RouterProvider, useParams } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'

// The whole website lives on one page (Home). Only legal pages and 404 are separate.
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms = lazy(() => import('./pages/Terms'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Old multi-page URLs keep working: they redirect to the matching section. */
function ToSection({ id, prefix }) {
  const { slug } = useParams()
  return <Navigate replace to={`/#${prefix && slug ? `${prefix}${slug}` : id}`} />
}

const legacy = [
  ['about', 'about'],
  ['services', 'services'], ['services/:slug', 'services', 'service-'],
  ['solutions', 'solutions'], ['solutions/:slug', 'solutions', 'solution-'],
  ['products', 'products'], ['products/:slug', 'products'],
  ['portfolio', 'portfolio'], ['portfolio/:slug', 'portfolio'],
  ['contact', 'contact'], ['careers', 'careers'],
  ['blog', 'insights'], ['blog/:slug', 'insights'],
].map(([path, id, prefix]) => ({ path, element: <ToSection id={id} prefix={prefix} /> }))

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'privacy-policy', element: <PrivacyPolicy /> },
      { path: 'terms', element: <Terms /> },
      ...legacy,
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  )
}
