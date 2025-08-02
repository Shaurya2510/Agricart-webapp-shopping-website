import React, { useState, useEffect } from 'react';
import './Product1.css';
import { useStateValue } from './StateProvider';

function Product({ id, title, image, price, rating }) {
    const [{ basket }, dispatch] = useStateValue();
    const [addedToCart, setAddedToCart] = useState(false);

    const addToBasket = () => {
        dispatch({
            type: 'ADD_TO_BASKET',
            item: {
                id: id,
                title: title,
                image: image,
                price: price,
                rating: rating,
            },
        });
        setAddedToCart(true);
    };

    useEffect(() => {
        if (addedToCart) {
            const timer = setTimeout(() => {
                setAddedToCart(false);
            }, 1500); // Display "Added to Cart" for 2 seconds
            return () => clearTimeout(timer);
        }
    }, [addedToCart]);

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            if (i < rating) {
                stars.push(<span key={i} role="img" aria-label="star">⭐️</span>);
            } else {
                stars.push(<span key={i} role="img" aria-label="star">☆</span>);
            }
        }
        return stars;
    };

    return (
        <div className="product">
            <div className="product__info">
                <p>{title}</p>
                <p className="product__price">
                    <small>₹</small>
                    <strong>{price}</strong>
                </p>
                <div className="product__rating">
                    {renderStars(rating)}
                </div>
            </div>

            <img src={image} alt={title} />

            <button onClick={addToBasket} disabled={addedToCart}>
                {addedToCart ? 'Added to Cart' : 'Add to Cart'}
            </button>
        </div>
    );
}

export default Product;
