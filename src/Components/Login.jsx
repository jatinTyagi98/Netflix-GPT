import React from 'react'
import Header from './Header'
import Form from './Form'
import { BG_IMAGE_URL } from '../constants'

const Login = () => {
  return (
    <div >
        <Header />
        <div className='absolute w-full h-full'>
            <img src={BG_IMAGE_URL} alt="Background Image" className='bg-cover h-full'/>
        </div>
        <Form />

    </div>
  )
}

export default Login