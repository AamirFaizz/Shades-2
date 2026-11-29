
import { createBrowserRouter } from 'react-router'
import Login from '../features/auth/pages/Login'
import Register from '../features/auth/pages/Register'
import Home from '../pages/Home'
import FreeLandingPage from '../pages/FreeLandingPage'
import Features from '../pages/Features'
import Services from '../pages/Services'
import Pricing from '../pages/Pricing'
import Contact from '../pages/Contact'
import BrowserAssets from '../pages/BrowserAssets'
import LearnMorn from '../pages/LearnMorn'
import ScheduleDemo from '../pages/ScheduleDemo'
import StartFreeTrial from '../pages/StartFreeTrial'
import CheckFullFeaturesList from '../pages/CheckFullFeaturesList'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />
    },
    {
        path: '/register',
        element: <Register />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/freelandingpage',
        element: <FreeLandingPage />
    },
    {
        path: '/features',
        element: <Features />
    },
    {
        path: '/services',
        element: <Services />
    },
    {
        path: '/pricing',
        element: <Pricing />
    },
    {
        path: '/contact',
        element: <Contact />
    },
    {
        path: '/browserassets',
        element: <BrowserAssets />
    },
    {
        path: '/learnmore',
        element: <LearnMorn />
    },
    {
        path: '/scheduledemo',
        element: <ScheduleDemo />
    },
    {
        path: '/startfreetrial',
        element: <StartFreeTrial />
    },
    {
        path: '/checkfullfeatureslist',
        element: <CheckFullFeaturesList />
    }
])