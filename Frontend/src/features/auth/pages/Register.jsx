
import React, { useState } from 'react'
import { Link } from 'react-router'
import { RiUserAddFill } from '@remixicon/react'
import { useAuth } from '../hook/useAuth'
import { useNavigate } from 'react-router'
import { RiCloseLargeLine } from '@remixicon/react' 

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
    <section className='w-full h-screen bg-amber-50 flex justify-center items-center'>

      <h1 onClick={() => navigate('/')}
        className='absolute top-10  right-10 bg-red-500 text-white rounded-full p-2 cursor-pointer'><RiCloseLargeLine size={32} /></h1>

      <main className='flex flex-col bg-sky-50 rounded-lg shadow-xl shadow-sky-400 w-75 lg:w-88 gap-7 px-7 lg:px-10'>
        <h1 className='text-3xl font-medium pt-5 text-sky-600 flex items-center gap-5'><RiUserAddFill />Register</h1>

        <form onSubmit={handleSubmit}
          className='flex flex-col gap-6'>

          <input onChange={(e) => setUsername(e.target.value)}
            required className='outline-none border-[1.6px] px-6 py-3 text-lg rounded-full focus:border-sky-400 focus:ring-2 focus:ring-sky-400/60'
            type="text" placeholder='Enter Username' />

          <input onChange={(e) => setEmail(e.target.value)}
            required className='outline-none border-[1.6px] px-6 py-3 text-lg rounded-full focus:border-sky-400 focus:ring-2 focus:ring-sky-400/60'
            type="email" placeholder='Enter Email' />

          <input onChange={(e) => setPassword(e.target.value)}
            required className='outline-none border-[1.6px] px-6 py-3 text-lg rounded-full focus:border-sky-400 focus:ring-2 focus:ring-sky-400/60'
            type="password" placeholder='Enter Password' />

          <button className='px-15 py-3 text-lg rounded-full bg-green-600 text-white active:scale-95 cursor-pointer'
          >Register</button>

          <p className='pb-6'>Already have an account ? <Link className='text-sky-600' to={'/login'}>Login</Link></p>
        </form>
      </main>
    </section>
  )
}

export default Register