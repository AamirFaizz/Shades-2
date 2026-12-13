
import React from 'react'
import { Link } from 'react-router'
import { RiCheckLine } from '@remixicon/react'

const features = [
  { title: 'Secure Login', description: 'Access your account with your email and password.' },
  { title: 'Quick Sign-up', description: 'Create a new account in just a few steps.' },
  { title: 'Demo Scheduling', description: 'Choose a date and time that works for you.' },
  { title: 'Responsive Design', description: 'Works smoothly on mobile, tablet and desktop.' },
  { title: 'Personal Dashboard', description: 'View all your important information in one place.' },
  { title: 'Customer Support', description: 'Get help whenever you need it.' },
]

const CheckFullFeaturesList = () => {
  return (
    <section className='min-h-screen bg-slate-950 px-4 py-16 text-slate-100'>
      <div className='mx-auto max-w-5xl text-center'>

        <h1 className='text-3xl font-bold sm:text-4xl'>All Features</h1>
        <p className='mt-3 text-slate-400'>Everything you get, all in one place.</p>

        <ul className='mt-10 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-3'>
          {features.map(({ title, description }) => (
            <li key={title} className='rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-amber-400'>
              <RiCheckLine size={24} className='text-amber-400' />
              <h2 className='mt-3 text-lg font-semibold'>{title}</h2>
              <p className='mt-1 text-sm text-slate-400'>{description}</p>
            </li>
          ))}
        </ul>

        <Link to='/' className='mt-10 inline-block rounded-lg bg-amber-400 px-8 py-3 font-semibold text-slate-950 hover:bg-amber-300'>
          Back to Home
        </Link>
      </div>
    </section>
  )
}

export default CheckFullFeaturesList