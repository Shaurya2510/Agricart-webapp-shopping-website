import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from './UserContext';
import './Login.css';
import { auth } from './firebase';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [isRegistering, setIsRegistering] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signIn } = useUser();
    const navigate = useNavigate();

    const handleRegister = () => {
        if (isRegistering) {
            if (!email || !password || !firstName || !lastName) {
                setError('Please enter all the details.');
            } else {
                setLoading(true);

                auth.createUserWithEmailAndPassword(email, password)
                    .then((userCredential) => {
                        const user = userCredential.user;

                        // Send email verification
                        user.sendEmailVerification()
                            .then(() => {
                                setError('Verification email sent. Please check your inbox.');
                                setLoading(false);
                            })
                            .catch((err) => {
                                setError('Failed to send verification email.');
                                console.error("Verification email error:", err);
                                setLoading(false);
                            });

                        // Do NOT log in or navigate unless verified
                    })
                    .catch((error) => {
                        setError('Error registering user. Please check your email and password.');
                        console.error("Error registering user:", error);
                        setLoading(false);
                    });
            }
        } else {
            setIsRegistering(true);
        }
    };

    const handleSignIn = () => {
        if (isRegistering) {
            setIsRegistering(false);
        } else {
            if (email && password) {
                setLoading(true);

                auth.signInWithEmailAndPassword(email, password)
                    .then((userCredential) => {
                        const user = userCredential.user;

                        if (user.emailVerified) {
                            signIn({ firstName, lastName, email });
                            setLoading(false);
                            navigate('/');
                        } else {
                            setError('Please verify your email before logging in.');
                            auth.signOut();
                            setLoading(false);
                        }
                    })
                    .catch((error) => {
                        setError('Error signing in. Please check your email and password.');
                        console.error("Error signing in:", error);
                        setLoading(false);
                    });
            } else {
                setError('Please enter all the details.');
            }
        }
    };


    const handleForgotPassword = async () => {
        if (email) {
            try {
                setLoading(true);
                await auth.sendPasswordResetEmail(email);
                setError('Password reset email sent. Check your inbox.');
                setLoading(false);
            } catch (error) {
                setError('Password reset email could not be sent. Please check your email address.');
                setLoading(false);
            }
        } else {
            setError('Please enter your email to reset the password.');
        }
    };

    return (
        <div className="login">
            <div className="logo" onClick={() => navigate('/')}>
                <img src="/images/Agricart.png" alt="Agricart Logo" />
            </div>
            <h1>{isRegistering ? 'Register' : 'Login'}</h1>
            <input
                type="text"
                placeholder="Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            {isRegistering && (
                <>
                    <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />
                </>
            )}
            {error && <p className="error">{error}</p>}
            {isRegistering ? (
                <>
                    {loading ? (
                        <p>Loading...</p>
                    ) : (
                        <button onClick={handleRegister}>Register</button>
                    )}
                    <p>Already have an account? <button onClick={handleSignIn}>Sign In</button></p>
                </>
            ) : (
                <>
                    {loading ? (
                        <p>Loading...</p>
                    ) : (
                        <button onClick={handleSignIn}>Sign In</button>
                    )}
                    <p onClick={handleForgotPassword} style={{ cursor: 'pointer', color: 'blue' }}>Forgot Password?</p>
                    <p>Not yet have an account? <button onClick={handleRegister}>Register Now</button></p>
                </>
            )}
        </div>
    );
}

export default Login;
