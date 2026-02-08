import React from 'react'
import { NETFLIX_LOGO_URL } from '../constants'

const Header = () => {
  return (
    <div className='absolute px-20 py-4 bg-linear-to-b from-black to-transparent h-64 w-full z-10'>
        <img className="w-44" src={NETFLIX_LOGO_URL} alt="Netflix Logo" />
    </div>
  )
}

export default Header