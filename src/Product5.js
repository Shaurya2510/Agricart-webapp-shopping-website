import React from 'react';
import './Product1.css';
import Product from "./Product";

function Product5({ addToCart }) {
    return (
        <div className="product1__row">
            <div className="product1__item">
                <Product
                    id="12321342"
                    title="Pedigree Adult small pack"
                    price={4000}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/70001924_15-pedigree-adult-gravy-dog-food-chicken-liver-chunks-in-gravy-25-rsa-off-value-pack.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321341"
                    title="Pedigree Adult"
                    price={6000}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/30005108_18-pedigree-dry-dog-food-chicken-vegetables-for-adult-dogs.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321343"
                    title="Whikas"
                    price={1500}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40235058_1-whiskas-wet-cat-food-adult-1-year-tuna-in-jelly-for-balanced-nutrition-shiny-coat.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321344"
                    title="Pedigree Adult"
                    price={2000}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/182218_15-pedigree-dry-dog-food-meat-rice-for-adult-dogs.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321345"
                    title="Purepet"
                    price={600}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/40217991_1-purepet-cat-litter-super-absorbent-clumping-formula-for-multiple-cats-lavender.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321346"
                    title="Pedigree Puppy"
                    price={800}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40085814_12-pedigree-puppy-dog-treat-chicken-liver-chunks-rs-25-off-value-saver-pack.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
        </div>
    );
}

export default Product5;
