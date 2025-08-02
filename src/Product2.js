import React from 'react';
import './Product1.css';
import Product from "./Product";

function Product2({ addToCart }) {
    return (
        <div className="product1__row">
            <div className="product1__item">
                <Product
                    id="12321331"
                    title="Chicken cold cut"
                    price={300}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/10000910_6-fresho-chicken-leg-with-skin.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321332"
                    title="Eggs"
                    price={50}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/40094159_3-fresho-farm-eggs-jumbo-large-antibiotic-residue-free.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321333"
                    title="Fish cut"
                    price={200}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40227702_1-fresho-tilapia-fish-curry-cut.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321334"
                    title="Mutton cut"
                    price={400}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40227609_1-fresho-mutton-lamb-curry-cut-from-whole-carcass-fresh-tender.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321335"
                    title="Eggs"
                    price={36}
                    rating={5}
                    image="https://www.licious.in/blog/wp-content/uploads/2022/01/eggs-1.jpg"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321336"
                    title="Kadaknath Chicken"
                    price={800}
                    rating={4}
                    image="https://www.meatmachli.com/cdn/shop/products/40195357_1-fresho-kadaknath-chicken-with-skin-curry-cut_1200x1200.jpg?v=1630002487"
                    addToCart={addToCart}
                />
            </div>
        </div>
    );
}

export default Product2;
