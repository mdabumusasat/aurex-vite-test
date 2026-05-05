import React from "react";
import { Link } from "react-router-dom";
import errorImg from "../assets/images/resource/404.png";

const ErrorSection = () => {
  return (
            <section className="">
                <div className="auto-container pt-70 pb-100">
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="error-page__inner theme-btn-main">
                                <div className="error-page__title-box">
                                    <img src={errorImg} alt=""/>
                                    <h3 className="error-page__sub-title mt-50">Page not found!</h3>
                                </div>
                                <p className="error-page__text">Sorry we can't find that page! The page you are looking <br/> for was never existed.</p>
                                <form className="error-page__form" role="search" aria-label="Search Form">
                                    <div className="error-page__form-input">
                                        <label className="visually-hidden">Search</label>
                                        <input type="search" id="error-search" name="s" placeholder="Search here" required aria-required="true"/>
                                        <button type="submit" aria-label="Submit Search"><i className="lnr lnr-icon-magnifier" aria-hidden="true"></i></button>
                                    </div>
                                </form>
                                <Link to="/" className="btn-style-one">
                                <span className="btn-title">Back to Home</span>
                                <span className="dot-box"><span className="dot-item"></span></span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  );
};

export default ErrorSection;
