import { lazy } from 'react'
import { createBrowserRouter, Navigate, RouterProvider, useParams } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'

// The website lives on one page (Home). Separate pages: one search landing page per
// service (/services/<slug>), the legal pages and 404.
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms = lazy(() => import('./pages/Terms'))
const NotFound = lazy(() => import('./pages/NotFound'))
const ServicePage = lazy(() => import('./pages/ServicePage'))

/** Old multi-page URLs keep working: they redirect to the matching section. */
function ToSection({ id, prefix }) {
  const { slug } = useParams()
  return <Navigate replace to={`/#${prefix && slug ? `${prefix}${slug}` : id}`} />
}

const legacy = [
  ['about', 'about'],
  ['services', 'services'],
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
      { path: 'services/:slug', element: <ServicePage /> },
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
