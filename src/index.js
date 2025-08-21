import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/site.css';
import './css/bundle.css';
import '../node_modules/font-awesome/css/font-awesome.min.css';
import logo from './img/logo.png';
import App from './App';
import NavBar from './Components/Navbar';
import Search from './Components/SearcInput';

const root = ReactDOM.createRoot(document.getElementById('root'));
const categories = [
        {
            id : 0,
            value: 'Test',
            isSelect: true
        },
        {
            id : 1,
            value: 'Test2',
            isSelect: true
        }
    ];
root.render(
  <div>
    <header>
      <div id="top-header">
        <div className="container">
          <ul className="header-links pull-left">
            <li><a href="#"><i className="fa fa-phone"></i> +021-95-51-84</a></li>
            <li><a href="#"><i className="fa fa-envelope-o"></i> email@email.com</a></li>
            <li><a href="#"><i className="fa fa-map-marker"></i> 1734 Stonecoal Road</a></li>
          </ul>
          <ul className="header-links pull-right">
            <li><a href="#"><i className="fa fa-dollar"></i> USD</a></li>
            <li><a href="#"><i className="fa fa-user-o"></i> My Account</a></li>
          </ul>
        </div>
      </div>
      <div id="header">
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <div className="header-logo">
                <a href="#" className="logo">
                  <img src={logo} alt=""/>
                </a>
              </div>
            </div>
            <div className="col-md-6">
              <div className="header-search">
              <Search categories={categories}/>
              </div>
            </div>
            <div className="col-md-3 clearfix">
              <div className="header-ctn">
                <div>
                  <a href="#">
                    <i className="fa fa-heart-o"></i>
                    <span>Your Wishlist</span>
                    <div className="qty">2</div>
                  </a>
                </div>
                <div className="dropdown">
                  <a className="dropdown-toggle" data-toggle="dropdown" aria-expanded="true">
                    <i className="fa fa-shopping-cart"></i>
                    <span>Your Cart</span>
                    <div className="qty">3</div>
                  </a>
                  <div className="cart-dropdown">
                    <div className="cart-list">
                      <div className="product-widget">
                        <div className="product-img">
                          <img src="./img/product01.png" alt=""/>
                        </div>
                        <div className="product-body">
                          <h3 className="product-name"><a href="#">product name goes here</a></h3>
                          <h4 className="product-price"><span className="qty">1x</span>$980.00</h4>
                        </div>
                        <button className="delete"><i className="fa fa-close"></i></button>
                      </div>

                      <div className="product-widget">
                        <div className="product-img">
                          <img src="./img/product02.png" alt=""/>
                        </div>
                        <div className="product-body">
                          <h3 className="product-name"><a href="#">product name goes here</a></h3>
                          <h4 className="product-price"><span className="qty">3x</span>$980.00</h4>
                        </div>
                        <button className="delete"><i className="fa fa-close"></i></button>
                      </div>
                    </div>
                    <div className="cart-summary">
                      <small>3 Item(s) selected</small>
                      <h5>SUBTOTAL: $2940.00</h5>
                    </div>
                    <div className="cart-btns">
                      <a href="#">View Cart</a>
                      <a href="#">Checkout  <i className="fa fa-arrow-circle-right"></i></a>
                    </div>
                  </div>
                </div>
                <div className="menu-toggle">
                  <a href="#">
                    <i className="fa fa-bars"></i>
                    <span>Menu</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
    <NavBar categories={categories}/>
    <App />
    <footer id="footer">
	<div className="section">
		<div className="container">
			<div className="row">
				<div className="col-md-3 col-xs-6">
					<div className="footer">
						<h3 className="footer-title">About Us</h3>
						<p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut.</p>
						<ul className="footer-links">
							<li><a href="#"><i className="fa fa-map-marker"></i>1734 Stonecoal Road</a></li>
							<li><a href="#"><i className="fa fa-phone"></i>+021-95-51-84</a></li>
							<li><a href="#"><i className="fa fa-envelope-o"></i>email@email.com</a></li>
						</ul>
					</div>
				</div>

				<div className="col-md-3 col-xs-6">
					<div className="footer">
						<h3 className="footer-title">Categories</h3>
						<ul className="footer-links">
							<li><a href="#">Hot deals</a></li>
							<li><a href="#">Laptops</a></li>
							<li><a href="#">Smartphones</a></li>
							<li><a href="#">Cameras</a></li>
							<li><a href="#">Accessories</a></li>
						</ul>
					</div>
				</div>

				<div className="clearfix visible-xs"></div>

				<div className="col-md-3 col-xs-6">
					<div className="footer">
						<h3 className="footer-title">Information</h3>
						<ul className="footer-links">
							<li><a href="#">About Us</a></li>
							<li><a href="#">Contact Us</a></li>
							<li><a href="#">Privacy Policy</a></li>
							<li><a href="#">Orders and Returns</a></li>
							<li><a href="#">Terms & Conditions</a></li>
						</ul>
					</div>
				</div>

				<div className="col-md-3 col-xs-6">
					<div className="footer">
						<h3 className="footer-title">Service</h3>
						<ul className="footer-links">
							<li><a href="#">My Account</a></li>
							<li><a href="#">View Cart</a></li>
							<li><a href="#">Wishlist</a></li>
							<li><a href="#">Track My Order</a></li>
							<li><a href="#">Help</a></li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div id="bottom-footer" className="section">
		<div className="container">
			<div className="row">
				<div className="col-md-12 text-center">
					<ul className="footer-payments">
						<li><a href="#"><i className="fa fa-cc-visa"></i></a></li>
						<li><a href="#"><i className="fa fa-credit-card"></i></a></li>
						<li><a href="#"><i className="fa fa-cc-paypal"></i></a></li>
						<li><a href="#"><i className="fa fa-cc-mastercard"></i></a></li>
						<li><a href="#"><i className="fa fa-cc-discover"></i></a></li>
						<li><a href="#"><i className="fa fa-cc-amex"></i></a></li>
					</ul>
					<span className="copyright">
						Copyright &copy;<script>document.write(new Date().getFullYear());</script> All rights reserved | This template is made with <i className="fa fa-heart-o" aria-hidden="true"></i> by <a href="https://colorlib.com" target="_blank">Colorlib</a>
					</span>
				</div>
			</div>
		</div>
	</div>
</footer>
    </div>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

