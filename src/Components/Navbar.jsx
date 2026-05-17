import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top border-bottom border-secondary">
        <div className="container">
          <Link to="/" className="navbar-brand text-danger fs-1 fw-bolder">
            MOVIESFLIX
          </Link>

          {/* Mobile Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item me-3">
                <Link className="nav-link active text-light fs-5" to="/home">
                  Home
                </Link>
              </li>
              <li className="nav-item me-3">
                <Link className="nav-link text-light fs-5" to="/about">
                  About
                </Link>
              </li>
              <li className="nav-item me-3">
                <Link className="nav-link text-light fs-5" to="/prices">
                  Pricing
                </Link>
              </li>
              <li className="nav-item me-3">
                <Link className="nav-link text-light fs-5" to="/customercare">
                  Customer Care
                </Link>
              </li>
            </ul>
            <div className="d-flex">
              <button
                className="btn btn-outline-light me-2"
                data-bs-toggle="modal"
                data-bs-target="#loginModal"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Login Modal */}
      <div className="modal fade" id="loginModal" tabIndex="-1" aria-labelledby="loginModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content bg-dark text-light">
            <div className="modal-header border-secondary">
              <h5 className="modal-title" id="loginModalLabel">Login to MOVIESFLIX</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="loginEmail" className="form-label">Email address</label>
                  <input 
                    type="email" 
                    className="form-control bg-secondary text-light" 
                    id="loginEmail" 
                    placeholder="Enter your email"
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="loginPassword" className="form-label">Password</label>
                  <input 
                    type="password" 
                    className="form-control bg-secondary text-light" 
                    id="loginPassword" 
                    placeholder="Enter your password"
                    required 
                  />
                </div>
                <div className="mb-3 form-check">
                  <input type="checkbox" className="form-check-input" id="rememberMe" />
                  <label className="form-check-label" htmlFor="rememberMe">Remember me</label>
                </div>
                <div className="d-grid">
                  <button type="submit" className="btn btn-danger">Login</button>
                </div>
              </form>
              <div className="text-center mt-3">
                <a href="#forgot" className="text-danger text-decoration-none">Forgot password?</a>
              </div>
              <hr className="border-secondary my-4" />
              <div className="text-center">
                <p className="mb-0">Don't have an account? 
                  <a 
                    href="#signup" 
                    className="text-danger text-decoration-none ms-1"
                    data-bs-dismiss="modal"
                    data-bs-toggle="modal"
                    data-bs-target="#signupModal"
                  >
                    Sign up here
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sign Up Modal */}
      <div className="modal fade" id="signupModal" tabIndex="-1" aria-labelledby="signupModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content bg-dark text-light">
            <div className="modal-header border-secondary">
              <h5 className="modal-title" id="signupModalLabel">Join MOVIESFLIX</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="firstName" className="form-label">First Name</label>
                    <input 
                      type="text" 
                      className="form-control bg-secondary text-light" 
                      id="firstName" 
                      placeholder="First name"
                      required 
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="lastName" className="form-label">Last Name</label>
                    <input 
                      type="text" 
                      className="form-control bg-secondary text-light" 
                      id="lastName" 
                      placeholder="Last name"
                      required 
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="signupEmail" className="form-label">Email address</label>
                  <input 
                    type="email" 
                    className="form-control bg-secondary text-light" 
                    id="signupEmail" 
                    placeholder="Enter your email"
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="signupPassword" className="form-label">Password</label>
                  <input 
                    type="password" 
                    className="form-control bg-secondary text-light" 
                    id="signupPassword" 
                    placeholder="Create a password"
                    required 
                  />
                  <div className="form-text text-muted">
                    Password must be at least 8 characters long.
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                  <input 
                    type="password" 
                    className="form-control bg-secondary text-light" 
                    id="confirmPassword" 
                    placeholder="Confirm your password"
                    required 
                  />
                </div>
                <div className="mb-3 form-check">
                  <input type="checkbox" className="form-check-input" id="termsAgreement" required />
                  <label className="form-check-label" htmlFor="termsAgreement">
                    I agree to the <a href="#terms" className="text-danger text-decoration-none">Terms of Service</a> and <a href="#privacy" className="text-danger text-decoration-none">Privacy Policy</a>
                  </label>
                </div>
                <div className="mb-3 form-check">
                  <input type="checkbox" className="form-check-input" id="newsletter" />
                  <label className="form-check-label" htmlFor="newsletter">
                    Send me special offers and updates
                  </label>
                </div>
                <div className="d-grid">
                  <button type="submit" className="btn btn-danger">Create Account</button>
                </div>
              </form>
              <hr className="border-secondary my-4" />
              <div className="text-center">
                <p className="mb-0">Already have an account? 
                  <a 
                    href="#login" 
                    className="text-danger text-decoration-none ms-1"
                    data-bs-dismiss="modal"
                    data-bs-toggle="modal"
                    data-bs-target="#loginModal"
                  >
                    Login here
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;