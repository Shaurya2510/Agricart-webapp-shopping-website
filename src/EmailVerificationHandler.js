// EmailVerificationHandler.js
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from './firebase';

function EmailVerificationHandler() {
    const navigate = useNavigate();

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const mode = urlParams.get('mode');
        const actionCode = urlParams.get('oobCode');

        if (mode === 'verifyEmail' && actionCode) {
            auth.applyActionCode(actionCode)
                .then(() => {
                    return auth.currentUser?.reload();
                })
                .then(() => {
                    if (auth.currentUser?.emailVerified) {
                        console.log("✅ Email verified, redirecting...");
                        navigate('/');
                    }
                })
                .catch((error) => {
                    console.error("❌ Error verifying email:", error.message);
                });
        }
    }, [navigate]);

    return null;
}

export default EmailVerificationHandler;
