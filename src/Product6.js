import React from 'react';
import './Product1.css';
import Product from "./Product";

function Product6({ addToCart }) {
    return (
        <div className="product1__row">
            <div className="product1__item">
                <Product
                    id="12321342"
                    title="Tulsi Green Tea"
                    price={100}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/20005452_3-organic-india-organic-tulsi-green-tea-pomegranate-stress-relieving.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321341"
                    title="Red Label"
                    price={150}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/1204482_1-red-label-tea.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321343"
                    title="Bisleri"
                    price={50}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/197353_1-bisleri-mineral-water.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321344"
                    title="Taj Mahal"
                    price={250}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/1204491_1-taj-mahal-tea.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321345"
                    title="Cothas Coffee"
                    price={300}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/186070_8-cothas-coffee-.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321346"
                    title="Bourn Vita"
                    price={350}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/1204514_11-bournvita-pro-health-drink-chocolate.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
        </div>
    );
}

export default Product6;