import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';


const Navbar = () => {
        const navigate = useNavigate()
    
  return (
    <nav className='absolute top-0 left-0 w-full z-30 bg-transparent text-amber-50 flex items-center justify-between px-6 py-4'>
        <div onClick={() => {
                navigate(-1)

            }} className="logo h-13 ml-4">
            <img className='h-13 w-auto' src="/logo.png" alt="Logo" />
        </div>
        <div className="headers">
            <ul className='flex gap-7 text-lg list-none'>

                <Link to={'/'}><li  className='cursor-pointer hover:scale-105 '>Home</li></Link>
            <Link to={'/chart/btc/bitcoin'}>
                <li className='cursor-pointer hover:scale-105'>Charts</li></Link>
                <Link to={'/pricing'}>
                <li className='cursor-pointer hover:scale-105'>Pricing</li></Link>
                <li className='cursor-pointer hover:scale-105'>About</li>
            </ul>
        </div>
        <div className="loginsignup flex gap-3">
            <button className='bg-amber-50 h-10 rounded-2xl text-black w-22' >Login</button>
            <button className='bg-amber-50 h-10 rounded-2xl text-black w-22'>Signup</button>
        </div>
    </nav>
  )
}

export default Navbar
