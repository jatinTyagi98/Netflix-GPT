import React, { useEffect } from 'react'
import Login from './Components/Login'
import Browse from './Components/Browse'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { onAuthStateChanged } from "firebase/auth";
import { auth } from './utils/firebase'
import { addUser, removeUser } from './redux/slices/userSlice'



function App() {
  const dispatch = useDispatch();

  const appRouter = createBrowserRouter([
    {
      path: '/',
      element: <Login />
    },
    {
      path: '/browse',
      element: <Browse />
    }
  ])

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log("auth checked")
        dispatch(addUser({email: user.email, uid: user.uid}));
      } else {
        console.log("No user is signed in");
        dispatch(removeUser());
      }
    });
  }, [])

  return (
       <div>
        <RouterProvider router={appRouter}/>
      </div>
  )
}

export default App
