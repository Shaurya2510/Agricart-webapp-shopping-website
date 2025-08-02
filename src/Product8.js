import React from 'react';
import './Product1.css';
import Product from "./Product";

function Product8({ addToCart }) {
    return (
        <div className="product1__row">
            <div className="product1__item">
                <Product
                    id="12321342"
                    title="Tata Simply better"
                    price={100}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40267383_2-tata-simply-better-plant-based-spicy-fingers-rich-in-protein-no-added-preservatives.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321341"
                    title="Mccain French Fries"
                    price={100}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/40016990_3-mccain-french-fries.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321343"
                    title="Burger Patty"
                    price={130}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40267384_2-tata-simply-better-plant-based-burger-patty-rich-in-protein-no-added-preservatives.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321344"
                    title="McCain Smilies"
                    price={125}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40016991_6-mccain-smiles-crispy-happy-potatoes.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321345"
                    title="Awadhi Seekh Kabab"
                    price={170}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/40267385_2-tata-simply-better-plant-based-awadhi-seekh-kebab-rich-in-protein-no-added-preservatives.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321346"
                    title="Nuggets"
                    price={250}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40267382_2-tata-simply-better-plant-based-nuggets-rich-in-protein-no-added-preservatives.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
        </div>
    );
}

export default Product8;
