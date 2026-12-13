
import React from 'react'
import { Link, useNavigate } from 'react-router'
import { RiCheckLine, RiCloseLargeLine, RiRocketLine } from '@remixicon/react'

const TRIAL_DAYS = 14

const features = [
  'Saare premium features ka access',
  'Kuch hi minutes mein setup',
  'Apne account ka personal dashboard',
  'Zaroorat par support team ki madad',
]

const StartFreeTrial = () => {
  const navigate = useNavigate()

  return (
    <section className='relative flex min-h-screen w-full items-center justify-center bg-slate-950 px-4 py-20 text-slate-100'>

      <button type='button' onClick={() => navigate('/')} aria-label='Close'
        className='absolute right-6 top-6 cursor-pointer rounded-full border border-slate-700 bg-slate-900 p-3 text-slate-400 transition hover:border-amber-400 hover:text-amber-400'>
        <RiCloseLargeLine size={20} />
      </button>

      <main className='w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center shadow-2xl shadow-amber-500/10 sm:p-10'>

        <div className='mx-auto mb-5 w-fit rounded-2xl bg-amber-400 p-4 text-slate-950'>
          <RiRocketLine size={32} />
        </div>

        <h1 className='text-4xl font-bold tracking-tight'>Start your free trial</h1>
        <p className='mt-3 text-slate-400'>{TRIAL_DAYS} din tak sab kuch free mein try karein.</p>

        <ul className='my-8 space-y-4 text-left'>
          {features.map((feature) => (
            <li key={feature} className='flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950 px-4 py-3'>
              <RiCheckLine size={20} className='shrink-0 text-amber-400' />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <button type='button' onClick={() => navigate('/register')}
          className='w-full cursor-pointer rounded-xl bg-amber-400 py-3 text-lg font-semibold text-slate-950 transition hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-200 active:scale-95'>
          Start free trial
        </button>

        <p className='mt-6 text-sm text-slate-400'>
          Already have an account?{' '}
          <Link to='/login' className='font-semibold text-amber-400 hover:underline'>Login</Link>
        </p>
      </main>
    </section>
  )
}

export default StartFreeTrial