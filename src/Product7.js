import React from 'react';
import './Product1.css';
import Product from "./Product";

function Product7({ addToCart }) {
    return (
        <div className="product1__row">
            <div className="product1__item">
                <Product
                    id="12321342"
                    title="Protien Puffs"
                    price={30}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/40220648_2-taali-protein-puffs-roasted-gluten-free-no-maida-msg-masala-mania-flavour.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321341"
                    title="Maggi Mega pack"
                    price={130}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/40125873_8-maggi-2-minute-noodles-masala.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321343"
                    title="Parle G"
                    price={80}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/102102_4-parle-gluco-biscuits-parle-g.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321344"
                    title="Little Hearts"
                    price={20}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/1200143_10-britannia-britannia-little-hearts-classic-sugar-sprinkled-heart-shaped-biscuits.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321345"
                    title="Pringles"
                    price={125}
                    rating={5}
                    image="https://www.bigbasket.com/media/uploads/p/l/40313758_1-pringles-potato-chips-tangy-tomato-twist.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
            <div className="product1__item">
                <Product
                    id="12321346"
                    title="JimJam"
                    price={35}
                    rating={4}
                    image="https://www.bigbasket.com/media/uploads/p/l/1201310_2-britannia-treat-jim-jam-biscuits.jpg?tr=w-1080,q=80"
                    addToCart={addToCart}
                />
            </div>
        </div>
    );
}

export default Product7;