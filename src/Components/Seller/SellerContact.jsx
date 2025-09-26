import Footer from '../Buyer/Footer/Footer';
import Navbar from "../Seller/SellerNavbar";
import "./SellerNavbar.css";

function Contact(){
    return(
        <>
       <Navbar showAuthButtons={false} /> {/* hides login/logout */}
       <div className='map'>
 
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.184983809151!2d75.83147697481218!3d11.24779858893108!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65b5c94b8f995%3A0x4357529d9b0a5170!2sHiLITE%20Business%20Park%2C%20near%20Tower%202%2C%20Poovangal%2C%20Pantheeramkavu%2C%20Kerala%20673014!5e0!3m2!1sen!2sin!4v1754893265390!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Our Location">
        </iframe>    
      </div>      
      <Footer />
        </>
    )
}
export default Contact;