import React, { useState } from "react";

// 👇 Import images (Vite)
import product1 from "../assets/images/resource/products/1.jpg";
import product2 from "../assets/images/resource/products/2.jpg";
import product3 from "../assets/images/resource/products/3.jpg";

const CheckoutSection = () => {
    const [isActive, setIsActive] = useState({
    status: false,
    key: 1,
  })

  const handleClick = (key) => {
    if (isActive.key === key) {
      setIsActive({
        status: false,
      })
    } else {
      setIsActive({
        status: true,
        key,
      })
    }
  }

  const [activePayment, setActivePayment] = useState(0);

  const payments = [
    "Credit Card / Debit Card",
    "Direct Bank Transfer",
    "Cheque Payment",
    "Other Payment",
  ];

  return (
    <section className="our-checkout">
      <div className="md-container pt-70 pb-100">
        <div className="section-content">

          <form>
            <div className="row mt-30">

              {/* Billing */}
              <div className="col-md-6">
                <div className="billing-details">
                  <h3 className="mb-30">Billing Details</h3>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <input className="form-control" placeholder="First Name" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input className="form-control" placeholder="Last Name" />
                    </div>
                    <div className="col-md-12 mb-3">
                      <input className="form-control" placeholder="Company Name" />
                    </div>
                    <div className="col-md-12 mb-3">
                      <input className="form-control" placeholder="Email Address" />
                    </div>
                    <div className="col-md-12 mb-3">
                      <input className="form-control" placeholder="Address" />
                    </div>
                    <div className="col-md-12 mb-3">
                      <input className="form-control" placeholder="Apartment (optional)" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <input className="form-control" placeholder="City" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <select className="form-control">
                        <option>Select State</option>
                        <option>Australia</option>
                        <option>UK</option>
                        <option>USA</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <input className="form-control" placeholder="Zip Code" />
                    </div>
                    <div className="col-md-6 mb-3">
                      <select className="form-control">
                        <option>Select Country</option>
                        <option>Australia</option>
                        <option>UK</option>
                        <option>USA</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="col-md-6">
                <h3>Additional Information</h3>
                <textarea
                  className="form-control"
                  placeholder="Order notes..."
                  rows={4}
                ></textarea>
              </div>

              {/* Order Table */}
              <div className="col-md-12 mt-30">
                <h3>Your Order</h3>

                <table className="table tbl-shopping-cart">
                  <thead>
                    <tr>
                      <th>Photo</th>
                      <th>Product</th>
                      <th>Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td><img src={product1} width="60" /></td>
                      <td>Headphone × 2</td>
                      <td>$36.00</td>
                    </tr>

                    <tr>
                      <td><img src={product2} width="60" /></td>
                      <td>Luggage × 3</td>
                      <td>$115.00</td>
                    </tr>

                    <tr>
                      <td><img src={product3} width="60" /></td>
                      <td>Watch × 1</td>
                      <td>$68.00</td>
                    </tr>

                    <tr>
                      <td>Subtotal</td>
                      <td></td>
                      <td>$180.00</td>
                    </tr>

                    <tr>
                      <td>Shipping</td>
                      <td></td>
                      <td>Free</td>
                    </tr>

                    <tr>
                      <td>Total</td>
                      <td></td>
                      <td>$250.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Payment */}
              <div className="col-md-12 mt-60">
                <div className="payment-method">
                  <h3>Choose a Payment Method</h3>
                  <ul className="accordion-box">
                    <li className="accordion block active-block">
                      <div
                        className={isActive.key === 1 ? "acc-btn active" : "acc-btn"}
                        onClick={() => handleClick(1)}
                        role="button"
                        tabIndex={0}
                        aria-expanded={isActive.key === 1}
                      >
                        <div className="icon-outer">
                          <i className="lnr-icon-chevron-down"></i>
                        </div>
                        Credit Card / Debit Card
                      </div>
                      <div
                        className={isActive.key === 1 ? "acc-content current" : "acc-content"}
                      >
                        <div className="payment-info">
                          <div className="row clearfix">
                            <div className="col-lg-6 col-md-6 col-sm-12 column">
                              <div className="field-input mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  name="Cname"
                                  placeholder="Name on the Card"
                                  required
                                />
                              </div>
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-12 column">
                              <div className="field-input mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  name="Cnumber"
                                  placeholder="Card Number"
                                  required
                                />
                              </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 column">
                              <div className="field-input mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  name="Edate"
                                  placeholder="Expiry Date"
                                  required
                                />
                              </div>
                            </div>
                            <div className="col-lg-3 col-md-6 col-sm-12 column">
                              <div className="field-input mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  name="Scode"
                                  placeholder="Security Code"
                                  required
                                />
                              </div>
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12 column">
                              <div className="field-input message-btn">
                                <button type="submit" className="btn-style-one" data-loading-text="Please wait...">
                                  <span className="btn-title">Make Payment</span>
                                  <span className="dot-box"><span className="dot-item"></span></span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                    <li className="accordion block">
                      <div
                        className={isActive.key === 2 ? "acc-btn active" : "acc-btn"}
                        onClick={() => handleClick(2)}
                        role="button"
                        tabIndex={0}
                        aria-expanded={isActive.key === 2}>
                        <div className="icon-outer">
                          <i className="lnr-icon-chevron-down"></i>
                        </div>
                        Direct Bank Transfer
                      </div>
                      <div
                        className={isActive.key === 2 ? "acc-content current" : "acc-content"}>
                        <div className="payment-info">
                          <p className="mb-0">
                            Make your payment directly into our bank account. Please use your
                            Order ID as the payment reference. Your order won’t be shipped until
                            the funds have cleared in our account.
                          </p>
                        </div>
                      </div>
                    </li>
                    <li className="accordion block">
                      <div
                        className={isActive.key === 3 ? "acc-btn active" : "acc-btn"}
                        onClick={() => handleClick(3)}
                        role="button"
                        tabIndex={0}
                        aria-expanded={isActive.key === 3}>
                        <div className="icon-outer">
                          <i className="lnr-icon-chevron-down"></i>
                        </div>
                        Cheque Payment
                      </div>
                      <div
                        className={isActive.key === 3 ? "acc-content current" : "acc-content"}>
                        <div className="payment-info">
                          <p className="mb-0">
                            Make your payment directly into our bank account. Please use your
                            Order ID as the payment reference. Your order won’t be shipped until
                            the funds have cleared in our account.
                          </p>
                        </div>
                      </div>
                    </li>
                    <li className="accordion block">
                      <div
                        className={isActive.key === 4 ? "acc-btn active" : "acc-btn"}
                        onClick={() => handleClick(4)}
                        role="button"
                        tabIndex={0}
                        aria-expanded={isActive.key === 4}>
                        <div className="icon-outer">
                          <i className="lnr-icon-chevron-down"></i>
                        </div>
                        Other Payment
                      </div>
                      <div
                        className={isActive.key === 4 ? "acc-content current" : "acc-content"}>
                        <div className="payment-info">
                          <p className="mb-0">
                            Make your payment directly into our bank account. Please use your
                            Order ID as the payment reference. Your order won’t be shipped until
                            the funds have cleared in our account.
                          </p>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </form>

        </div>
      </div>
    </section>
  );
};

export default CheckoutSection;