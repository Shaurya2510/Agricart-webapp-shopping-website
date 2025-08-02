import React from 'react';
import { Link } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import './Header.css';
import { useStateValue } from './StateProvider';
import { useUser } from './UserContext';

function Header() {
    const [{ basket }, dispatch] = useStateValue();
    const { user, signOut } = useUser();

    const handleSignOut = () => {
        signOut();
    };

    return (
        <div className='header'>
            <Link to="/">
                <img className="header__logo" src="/images/Agricart.png" alt="Agricart Logo" />
            </Link>
            <div className="header__search">
                <input
                    className='header__searchInput'
                    type="text"
                    placeholder="Search anything in Agricart..."
                />
                <SearchIcon className="header__searchIcon" />
            </div>
            <div className="header__nav">
                <Link to="/login">
                    <div className="header__option">
                        <span className="header__optionLineOne">Hello {user ? user.firstName : 'Guest'}</span>
                        <span className="header__optionLineTwo">
                            {user ? <span onClick={handleSignOut}>Sign Out</span> : 'Sign In'}
                        </span>
                    </div>
                </Link>
                <Link to="/yourorders">
                    <div className="header__option">
                        <span className="header__optionLineOne">Your</span>
                        <span className="header__optionLineTwo">Orders</span>
                    </div>
                </Link>
                <Link to="/contactus">
                    <div className="header__option">
                        <span className="header__optionLineOne">Contact</span>
                        <span className="header__optionLineTwo">Us</span>
                    </div>
                </Link>
                <Link to="/basket">
                    <div className="header__option header__OptionBasket">
                        <ShoppingBasketIcon />
                        <span className="header__basketCount">{basket?.length}</span>
                    </div>
                </Link>
            </div>
        </div>
    );
}

export default Header;
