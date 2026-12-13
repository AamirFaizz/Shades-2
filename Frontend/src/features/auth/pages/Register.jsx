
import React, { useState } from 'react'
import { Link } from 'react-router'
import { RiUserAddFill, RiUserLine, RiMailLine, RiLockPasswordLine, RiCloseLargeLine } from '@remixicon/react'
import { useAuth } from '../hook/useAuth'
import { useNavigate } from 'react-router'

const inputClass = 'w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-slate-100 placeholder-slate-500 outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/40'
const iconClass = 'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 transition group-focus-within:text-amber-400'

const Register = () => {

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const { handleRegister } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()

    try {
      await handleRegister({ username, email, password })
      alert('Register Successfuly')
      navigate('/')
    } catch (error) {
      alert('Register Failed')
      console.log('Register Failed', error)
    }
  }

  return (
    <section className='relative flex min-h-screen w-full items-center justify-center bg-slate-950 px-4 py-20 text-slate-100'>

      <button type='button' onClick={() => navigate('/')} aria-label='Close'
        className='absolute right-6 top-6 cursor-pointer rounded-full border border-slate-700 bg-slate-900 p-3 text-slate-400 transition hover:border-amber-400 hover:text-amber-400'>
        <RiCloseLargeLine size={20} />
      </button>

      <main className='w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-amber-500/10 sm:p-10'>

        <div className='mb-8 flex flex-col items-center text-center'>
          <div className='mb-4 rounded-2xl bg-amber-400 p-4 text-slate-950'>
            <RiUserAddFill size={28} />
          </div>
          <h1 className='text-3xl font-bold tracking-tight'>Register</h1>
          <p className='mt-2 text-sm text-slate-400'>Create your account to get started</p>
        </div>

        <form onSubmit={handleSubmit} className='flex flex-col gap-5'>

          <label className='group relative block'>
            <RiUserLine size={20} className={iconClass} />
            <input onChange={(e) => setUsername(e.target.value)} required
              className={inputClass} type='text' placeholder='Enter Username'
              aria-label='Username' autoComplete='username' />
          </label>

          <label className='group relative block'>
            <RiMailLine size={20} className={iconClass} />
            <input onChange={(e) => setEmail(e.target.value)} required
              className={inputClass} type='email' placeholder='Enter Email'
              aria-label='Email' autoComplete='email' />
          </label>

          <label className='group relative block'>
            <RiLockPasswordLine size={20} className={iconClass} />
            <input onChange={(e) => setPassword(e.target.value)} required
              className={inputClass} type='password' placeholder='Enter Password'
              aria-label='Password' autoComplete='new-password' />
          </label>

          <button type='submit'
            className='mt-2 cursor-pointer rounded-xl bg-amber-400 py-3 text-lg font-semibold text-slate-950 transition hover:bg-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-200 active:scale-95'>
            Register
          </button>
        </form>

        <p className='mt-6 text-center text-sm text-slate-400'>
          Already have an account?{' '}
          <Link to='/login' className='font-semibold text-amber-400 hover:underline'>Login</Link>
        </p>
      </main>
    </section>
  )
}

export default Register