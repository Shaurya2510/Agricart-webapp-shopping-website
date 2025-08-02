import React from 'react';
import './Product1.css';
import Product from "./Product";

function Product1({ addToCart }) {
    return (
        <div className="product1__row">
            <div className="product1__item">
                <Product
                    id='12321342'
                    title='Fresh Carrots'
                    price={40}
                    rating={4}
                    image='/images/carrot.png'
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id='12321341'
                    title='Fresh Cauliflower'
                    price={20}
                    rating={5}
                    image='/images/cauliflower.jpg'
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id='12321343'
                    title='Fresh Cabbage'
                    price={20}
                    rating={4}
                    image='/images/ cabbage.jpeg'
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id='12321344'
                    title='Fresh Onions'
                    price={65}
                    rating={4}
                    image='/images/onions.png'
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id='12321345'
                    title='Fresh Capsium'
                    price={80}
                    rating={5}
                    image='/images/capsicum.jpg'
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id='12321346'
                    title='Fresh Broccoli'
                    price={100}
                    rating={4}
                    image='/images/broccoli.jpeg'
                    addToCart={addToCart}
                />
            </div>
        </div>
    );
}

export default Product1;
