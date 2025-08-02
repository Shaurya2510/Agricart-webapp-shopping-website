import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from './axios';
import './Payment.css';
import { useStateValue } from './StateProvider';

function Payment() {
    const [{ basket }, dispatch] = useStateValue();
    const stripe = useStripe();
    const elements = useElements();
    const navigate = useNavigate();

    const [succeeded, setSucceeded] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [error, setError] = useState(null);
    const [disabled, setDisabled] = useState(true);
    const [clientSecret, setClientSecret] = useState('');

    const getBasketTotal = (basket) =>
        basket?.reduce((amount, item) => amount + item.price, 0);

    useEffect(() => {
        const fetchClientSecret = async () => {
            const total = getBasketTotal(basket) * 100;
            try {
                const res = await axios.post(`/payments/create?total=${total}`);
                setClientSecret(res.data.clientSecret);
            } catch (err) {
                console.error('Failed to fetch client secret:', err);
                setError('Failed to prepare payment');
            }
        };
        if (basket.length > 0) fetchClientSecret();
    }, [basket]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setProcessing(true);

        try {
            const payload = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: elements.getElement(CardElement),
                },
            });

            if (payload.error) throw new Error(payload.error.message);

            if (payload.paymentIntent?.status === 'succeeded') {
                setSucceeded(true);
                setProcessing(false);
                dispatch({ type: 'EMPTY_BASKET' });
                navigate('/yourorders');
            } else {
                throw new Error('Payment not successful');
            }
        } catch (err) {
            console.error('Payment failed:', err.message);
            setError(`Payment failed: ${err.message}`);
            setProcessing(false);
        }
    };

    const handleChange = (event) => {
        setDisabled(event.empty);
        setError(event.error ? event.error.message : '');
    };

    return (
        <div className="payment">
            <h2>Payment</h2>
            <form onSubmit={handleSubmit}>
                <CardElement onChange={handleChange} />
                <div className="payment__priceContainer">
                    <h3>Order Total: ₹{getBasketTotal(basket).toFixed(2)}</h3>
                    <button disabled={processing || disabled || succeeded}>
                        {processing ? 'Processing…' : 'Buy Now'}
                    </button>
                </div>
                {error && <div className="payment__error">{error}</div>}
                {succeeded && <p className="payment__success">Payment successful!</p>}
            </form>
        </div>
    );
}

export default Payment;