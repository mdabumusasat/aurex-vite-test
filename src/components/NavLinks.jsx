import React from "react";
import { Link } from 'react-router-dom';

function Navigation() {
    return (
        <ul className="navigation">
            <li className="current dropdown">
                <Link to="/">Home</Link>
                <ul>
                <li><Link to="/">Home 01</Link></li>
                <li><Link to="/index-2">Home 02</Link></li>
                </ul>
            </li>
            <li className="dropdown"><Link to="#">Pages</Link>
                <ul>
                <li><Link to="/page-about">About</Link></li>
                <li><Link to="/page-faq">Faq</Link></li>
                <li><Link to="/page-pricing">Pricing</Link></li>
                <li className="dropdown"><Link to="#">Project</Link>
                    <ul>
                    <li><Link to="/page-projects">Project List</Link></li>
                    <li><Link to="/page-project-details">Project Details</Link></li>
                    </ul>
                </li>
                <li className="dropdown"><Link to="#">Team</Link>
                    <ul>
                    <li><Link to="/page-team">Team List</Link></li>
                    <li><Link to="/page-team-details">Team Details</Link></li>
                    </ul>
                </li>
                <li className="dropdown"><Link to="#">Shop</Link>
                    <ul>
                    <li><Link to="/shop-products">Products</Link></li>
                    <li><Link to="/shop-products-sidebar">Products with Sidebar</Link></li>
                    <li><Link to="/shop-product-details">Product Details</Link></li>
                    <li><Link to="/shop-cart">Cart</Link></li>
                    <li><Link to="/shop-checkout">Checkout</Link></li>
                    </ul>
                </li>
                <li><Link to="/page-testimonial">Testimonials</Link></li>
                <li><Link to="/page-404">404</Link></li>
                </ul>
            </li>
            <li className="dropdown"><Link to="#">Services</Link>
                <ul>
                <li><Link to="/page-services">Services List</Link></li>
                <li><Link to="/page-service-details">Services Details</Link></li>
                </ul>
            </li>
            <li className="dropdown"><Link to="/news-grid">Blog</Link>
                <ul>
                <li><Link to="/news-grid">Blog</Link></li>
                <li><Link to="/news-details">Blog Details</Link></li>
                </ul>
            </li>
            <li><Link to="/page-contact">Contact</Link></li>
        </ul>
    );
}

export default Navigation;
