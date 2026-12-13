
import React from 'react'
import { useNavigate } from 'react-router'

const inputClass = 'mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none scheme-dark focus:border-amber-400'

const ScheduleDemo = () => {
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    alert('🎉 Thank you! Your demo request has been received successfully!')
    navigate('/')
  }

  return (
    <section className='flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-slate-100'>
      <form onSubmit={handleSubmit}
        className='w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:max-w-lg sm:p-8'>

        <h1 className='text-2xl font-bold sm:text-3xl'>Schedule a demo</h1>

        <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2'>
          <label className='block text-sm text-slate-300 sm:col-span-2'>
            Full name
            <input type='text' placeholder='Enter full name' autoComplete='name' required className={inputClass} />
          </label>

          <label className='block text-sm text-slate-300 sm:col-span-2'>
            Email
            <input type='email' placeholder='Enter email' autoComplete='email' required className={inputClass} />
          </label>

          <label className='block text-sm text-slate-300'>
            Date
            <input type='date' required className={inputClass} />
          </label>

          <label className='block text-sm text-slate-300'>
            Time
            <input type='time' required className={inputClass} />
          </label>
        </div>

        <button type='submit' className='mt-6 w-full cursor-pointer rounded-lg bg-amber-400 py-3 font-semibold text-slate-950 hover:bg-amber-300'>
          Schedule demo
        </button>
      </form>
    </section>
  )
}

export default ScheduleDemo