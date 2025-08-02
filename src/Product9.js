import React from 'react';
import './Product1.css';
import Product from "./Product";

function Product9({ addToCart }) {
    return (
        <div className="product1__row">
            <div className="product1__item">
                <Product
                    id="12321342"
                    title="Fresho Apple Shimla Regular"
                    price={150}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/1203769_1-fresho-apple-shimla-regular.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321341"
                    title="Fresho Orange Nagpur Regular"
                    price={120}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/10000266_30-fresho-orange-nagpur-regular.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321343"
                    title="Fresho Coconut Medium"
                    price={30}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/10000093_16-fresho-coconut-medium.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321344"
                    title="Fresho Pomegranate Small"
                    price={150}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40120006_6-fresho-pomegranate-small.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321345"
                    title="Fresho Watermelon Medium"
                    price={50}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/40103540_5-fresho-watermelon-medium.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321346"
                    title="Fresho Kiwi Green"
                    price={100}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/20000911_30-fresho-kiwi-green.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
        </div>
    );
}

export default Product9;
