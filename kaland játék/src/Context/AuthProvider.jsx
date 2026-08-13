import {
  createContext,
  useState,
  useCallback,
  useContext,
  useEffect,
} from "react";
import { useIdToken } from "react-firebase-hooks/auth";
import auth from "../firebase/auth";
import { useEffect } from "react";
import {
  signOut as fbSignOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  AuthErrorCodes,
} from "firebase/auth";

const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, loading] = useIdToken(auth);
  const [error, setError] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    user
      ?.getIdTokenResult()
      .then((idTokenResult) => {
        if (idTokenResult.claims.admin) {
          setIsAdmin(true);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, [user]);

  const signInWithCreds = useCallback((email, password) => {
    setError(null);
    return signInWithEmailAndPassword(auth, email, password).catch((err) => {
      if (err.code === AuthErrorCodes.INVALID_LOGIN_CREDENTIALS) {
        setError("Wrong Credentials");
      } else {
        setError("Authentication error");
      }
    });
  }, []);

  const signUpWithCreds = useCallback((email, password) => {
    setError(null);
    return createUserWithEmailAndPassword(auth, email, password).catch(
      (err) => {
        if (err.code === AuthErrorCodes.EMAIL_EXISTS) {
          setError("Email already exists");
        } else if (err.code === AuthErrorCodes.INVALID_EMAIL) {
          setError("Invalid email address");
        } else if (err.code === AuthErrorCodes.INVALID_PASSWORD) {
          setError("Invalid password");
        } else {
          setError("Authentication error");
        }
      },
    );
  }, []);

  const signOut = useCallback(() => {
    setError(null);
    return fbSignOut(auth);
  }, []);

  const reset = useCallback(() => {
    setError(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        error,
        user,
        isAdmin,
        signOut,
        signInWithCreds,
        signUpWithCreds,
        reset,
      }}
    >
      {loading ? <div>Loading...</div> : children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

// eslint-disable-next-line react-refresh/only-export-components
export const useToken = () => useAuth()?.user?.accessToken;

export default AuthProvider;
