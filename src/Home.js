import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "./Home.css";

function Home() {
    const images = [
        "https://cdn.zeptonow.com/production///tr:w-981,ar-981-342,pr-true,f-webp,q-80/inventory/banner/afa4956b-92cb-423e-81f0-1cfc2aff9fcf-Premium_promo_entry_point__(4).png",
        "https://cdn.zeptonow.com/production///tr:w-981,ar-981-342,pr-true,f-webp,q-80/inventory/banner/ece53ec8-bf95-43a3-9578-c747095a2acc-Premium_Ind-matches_NEW.png",
        "https://cdn.zeptonow.com/production///tr:w-981,ar-981-342,pr-true,f-webp,q-80/inventory/banner/d0c6f561-78b8-4798-a2b4-d0f4023c663a-new_Premium_promo_199_copy_35_(1).png"
    ];

    const shopDetails = [
        {
            name: "Farm Fresh",
            itemsSelling: "Fresh Vegetables",
        },
        {
            name: "Yolk me over",
            itemsSelling: "Meat and Eggs",
        },
        {
            name: "Dairy Delight",
            itemsSelling: "Dairy Products",
        },
        {
            name: "Exotic happiness",
            itemsSelling: "Gourmet Section",
        },
        {
            name: "The pet jungle",
            itemsSelling: "Pet Items",
        },
        {
            name: "Liquid Refreshing.",
            itemsSelling: "Beverages",
        },
        {
            name: "The snack station",
            itemsSelling: "Munchies",
        },
        {
            name: "Frozen delicacy",
            itemsSelling: "Frozen Items",
        },
        {
            name: "Fresh Picks",
            itemsSelling: "Fresh Fruits",
        },


    ];

    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((currentImageIndex + 1) % images.length);
        }, 3000);

        return () => {
            clearInterval(interval);
        }
    }, [currentImageIndex, images.length]);

    const containers = shopDetails.map((shop, index) => (
        <Link to={`/product${index + 1}`} key={index}>
            <div className="container">
                <p>Shop Name: {shop.name}</p>

                <p> {shop.itemsSelling}</p>
                <p> { }</p>
            </div>
        </Link>
    ));

    return (
        <div className="home">
            <img
                className="home__image"
                src={images[currentImageIndex]}
                alt={`Image ${currentImageIndex + 1}`}
            />
            <div className="container-grid">
                {containers}
            </div>
        </div>
    );
}

export default Home;
