import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom'
import { checkValidation } from '../utils/validate';
import { auth } from '../utils/firebase';
import { createUser, signInUser } from '../utils/authentication';


const Form = () => {    
    const [isSignInForm, setIsSignInForm] = useState(true);
    const [errorMessage, setErrorMessage] = useState(null);

    const emailRef = useRef(null);
    const passwordRef = useRef(null);
    const nameRef = useRef(null);

    const navigate = useNavigate();


    const handleFormToggle = () => {
        setIsSignInForm(!isSignInForm);
    }

    const handleSubmit = () => {
        const email = emailRef.current.value;
        const password = passwordRef.current.value;
        // const name = nameRef.current.value;

        const validationError = checkValidation(email, password);
        if(validationError) {
            setErrorMessage(validationError);
            return;
        } else {
            setErrorMessage(null);
        }

        if(isSignInForm) {
            // Sign In Logic
            console.log("Signing in");
            signInUser(auth, email, password, navigate, setErrorMessage);
            

        } else {
            // Sign Up Logic
            console.log("Signing Up");
            createUser(auth, email, password, navigate, setErrorMessage);

        }
    }
    console.log({ errorMessage })
  return (
    <>
        <form onClick={(e) => e.preventDefault()} className='absolute w-3/12 h-1/2 bottom-40 mx-auto left-0 right-0 bg-black/80 p-6 rounded-md flex flex-col gap-4 z-20'>
            <h2 className='text-white text-2xl font-bold'>{isSignInForm ? "Sign In" : "Sign Up"}</h2>
            <input type="text" ref={nameRef} placeholder="Name" className={`px-4 py-2 rounded-l-md focus:outline-none bg-stone-700 text-white ${isSignInForm ? 'hidden' : ''}`} />
            <input type="email" ref={emailRef} placeholder='Email Address' className='px-4 py-2 rounded-l-md focus:outline-none bg-stone-700 text-white' />
            <input type="password" ref={passwordRef} placeholder='Password' className='px-4 py-2 focus:outline-none bg-stone-700 text-white' />
            {errorMessage && <p className="text-red-600 font-bold">{errorMessage}</p>}
            <button 
              className='bg-red-600 text-white py-2 rounded-md font-bold mt-4 cursor-pointer'
              onClick={handleSubmit}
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