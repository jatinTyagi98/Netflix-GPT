import React, { useState } from 'react'

const Form = () => {    
    const [isSignInForm, setIsSignInForm] = useState(true);

    const handleFormToggle = () => {
        setIsSignInForm(!isSignInForm);
    }
    
  return (
    <>
        <form onClick={(e) => e.preventDefault()} className='absolute w-3/12 h-1/2 bottom-40 mx-auto left-0 right-0 bg-black/80 p-6 rounded-md flex flex-col gap-4 z-20'>
            <h2 className='text-white text-2xl font-bold'>{isSignInForm ? "Sign In" : "Sign Up"}</h2>
            <input type="text" placeholder="Name" className={`px-4 py-2 rounded-l-md focus:outline-none bg-stone-700 text-white ${isSignInForm ? 'hidden' : ''}`} />
            <input type="email" placeholder='Email Address' className='px-4 py-2 rounded-l-md focus:outline-none bg-stone-700 text-white' />
            <input type="password" placeholder='Password' className='px-4 py-2 focus:outline-none bg-stone-700 text-white' />
            <button 
              className='bg-red-600 text-white py-2 rounded-md font-bold mt-4 cursor-pointer'
            >
              {isSignInForm ? "Sign In" : "Sign Up"}
            </button>
            <div>
              <p className='text-gray-400 text-sm'>{isSignInForm ? 'New to Netflix?' : 'Already have an account?'} <span onClick={handleFormToggle} className='text-white cursor-pointer'>{isSignInForm ? "Sign Up Now" : "Sign In Now"}</span></p>
            </div>
        </form>
    </>
  )
}

export default Form