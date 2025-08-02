import React from 'react';
import './Product1.css';
import Product from "./Product";

function Product4({ addToCart }) {
    return (
        <div className="product1__row">
            <div className="product1__item">
                <Product
                    id="12321351"
                    title="Olive Oil"
                    price={2000}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/1211853_3-borges-olive-oil-extra-light.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321352"
                    title="Nutella"
                    price={250}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/40102776_6-nutella-hazelnut-spread-with-cocoa.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321353"
                    title="Plain Oats"
                    price={300}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/1212330_6-bb-royal-instant-oats.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321354"
                    title="Muesli"
                    price={600}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40186775_3-yoga-bar-wholegrain-breakfast-muesli-dark-chocolate-cranberry.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321355"
                    title="Product 5"
                    price={30}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/40102776_6-nutella-hazelnut-spread-with-cocoa.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321356"
                    title="Cashew Nuts"
                    price={1600}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/1226852_1-bb-royal-bb-royal-cashewgodambi-wholestandy-ziplock-pouch.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
        </div>
    );
}

export default Product4;
