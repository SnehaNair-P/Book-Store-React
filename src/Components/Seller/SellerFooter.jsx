import './Footer.css';
import logo from "../Navbar/Images/logo.png";
import facebook from "../Footer/Images/facebook.png";
import instagram from "../Footer/Images/instagram.png";
import twitter from "../Footer/Images/twitter.png";


function Footer(){
    return(
        <div className='footer-seller'>
            <div className='footer-logo-seller'>
                <div  className='logo-img-seller'>
                    <img src={logo} alt='Logo'/>
                </div>
                <div className='logo-name-seller'>
                    <h1>BookStore</h1>
                    <h5>Books for all</h5>
                </div>
            </div>
            <div className='footer-list-seller'>
                <a href="/seller-home">Home</a>
                <a href="/about">About us</a>
                <a href="/SellerContact">Contact Us</a>
            </div>
            <div className='Social-media-seller'>
                <div className='fb-seller'>
                    <a href="https://www.facebook.com/">
                     <img src={facebook} alt='facebook' />
                    </a> 
                </div>
                <div className='insta-seller'>
                    <a href="https://www.instagram.com/">
                     <img src={instagram} alt="instagram" />
                    </a> 
                </div>
                <div className='x-seller'>
                    <a href="https://x.com/?lang=en">
                     <img src={twitter} alt="twitter" />
                    </a>
                </div>
            </div>
            <div className='copy-right-seller'>
                <p>© 2025 BookStore. All Rights Reserved.</p>
            </div>
        </div>
    )
}

export default Footer;