import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export const createUser = (auth, email, password, navigate, setErrorMessage) => {
    return createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log(user)
    navigate('/browse');
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log({ errorCode, errorMessage })
    setErrorMessage(errorCode + " : " +errorMessage);
    navigate('/');
    // ..
  });
};

export const signInUser = (auth, email, password, navigate, setErrorMessage) => {
    return signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user)
    navigate('/browse');
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log({ errorCode, errorMessage })
    setErrorMessage(errorCode + " : " +errorMessage);
    navigate('/');
  });
}