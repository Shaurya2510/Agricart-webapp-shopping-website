import React from 'react';
import './Product1.css';
import Product from "./Product";

function Product3({ addToCart }) {
  return (
    <div className="product1__row">
      <div className="product1__item">
        <Product
          id="12321321"
          title="Amul Butter"
          price={200}
          rating={4}
          image="https://www.bigbasket.com/media/uploads/p/l/104864_8-amul-butter-pasteurised.jpg?tr=w-1080,q=80"
          addToCart={addToCart}
        />
      </div>
      <div className="product1__item">
        <Product
          id="12321322"
          title="Amul Panner"
          price={200}
          rating={5}
          image="https://www.bigbasket.com/media/uploads/p/l/279588_7-amul-malai-paneer.jpg?tr=w-1080,q=80"
          addToCart={addToCart}
        />
      </div>
      <div className="product1__item">
        <Product
          id="12321323"
          title="Milky Mist Curd"
          price={125}
          rating={4}
          image="https://www.bigbasket.com/media/uploads/p/l/1209134_4-milky-mist-natural-set-curd.jpg?tr=w-1080,q=80"
          addToCart={addToCart}
        />
      </div>
      <div className="product1__item">
        <Product
          id="12321324"
          title="Amul Buttermilk"
          price={12}
          rating={4}
          image="https://www.bigbasket.com/media/uploads/p/l/180584_8-amul-masti-buttermilk-spice.jpg?tr=w-1080,q=80"
          addToCart={addToCart}
        />
      </div>
      <div className="product1__item">
        <Product
          id="12321325"
          title="Almond Milk"
          price={170}
          rating={5}
          image="https://www.bigbasket.com/media/uploads/p/l/1209224_2-so-good-drink-almond-fresh-chocolate.jpg?tr=w-1080,q=80"
          addToCart={addToCart}
        />
      </div>
      <div className="product1__item">
        <Product
          id="12321326"
          title="Amul Mozzerela"
          price={400}
          rating={4}
          image="https://www.bigbasket.com/media/uploads/p/l/40191706_2-amul-diced-cheese-blend.jpg?tr=w-1080,q=80"
          addToCart={addToCart}
        />
      </div>
    </div >
  );
}

export default Product3;
