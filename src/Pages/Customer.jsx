import React from 'react';  
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// Import the specific icon objects
import { faPhoneAlt } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faComments } from '@fortawesome/free-solid-svg-icons';
// import { faBook } from '@fortawesome/free-solid-svg-icons';
import { faVideo } from '@fortawesome/free-solid-svg-icons';
import { faUsers } from '@fortawesome/free-solid-svg-icons';
import { faChartLine } from '@fortawesome/free-solid-svg-icons';

const CustomerCare = () => {
  return (
    <div className="bg-light">
      {/* Hero Section */}
      <section className="bg-danger bg-gradient py-5 text-white">
        <div className="container py-5 text-center">
          <h1 className="display-4 fw-bold mt-5 mb-3">Customer Support</h1>
          <p className="lead fs-3 mb-2">We're here to help! Contact our support team anytime.</p>
          <p className="fs-5 opacity-75">24/7 Support | Fast Response | Expert Help</p>
        </div>
      </section>

      {/* Contact Methods Section */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow border-0 rounded-3">
                <div className="card-body text-center p-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                    <FontAwesomeIcon icon={faPhoneAlt} className="fa-2x text-primary" />
                  </div>
                  <h3 className="card-title h4">Phone Support</h3>
                  <p className="card-text text-muted">Speak directly with our support agents</p>
                  <p className="fw-bold fs-5 text-primary mb-1">1-800-SUPPORT</p>
                  <small className="text-muted">Available 24/7</small>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 shadow border-0 rounded-3">
                <div className="card-body text-center p-4">
                  <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                    <FontAwesomeIcon icon={faEnvelope} className="fa-2x text-success" />
                  </div>
                  <h3 className="card-title h4">Email Support</h3>
                  <p className="card-text text-muted">Send us your queries and get detailed responses</p>
                  <p className="fw-bold fs-5 text-success mb-1">support@company.com</p>
                  <small className="text-muted">Response within 2 hours</small>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 shadow border-0 rounded-3">
                <div className="card-body text-center p-4">
                  <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                    <FontAwesomeIcon icon={faComments} className="fa-2x text-info" />
                  </div>
                  <h3 className="card-title h4">Live Chat</h3>
                  <p className="card-text text-muted">Instant messaging with our support team</p>
                  <button className="btn btn-info text-white mt-2 px-4">Start Chat</button>
                  <small className="text-muted d-block mt-2">Available 9AM-9PM EST</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 col-xl-6">
              <div className="card shadow border-0 rounded-3">
                <div className="card-header bg-danger text-white rounded-top-3 py-3">
                  <h3 className="mb-0 text-center">Send us a Message</h3>
                </div>
                <div className="card-body p-4 p-md-5">
                  <form>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label htmlFor="firstName" className="form-label fw-semibold">First Name</label>
                        <input type="text" className="form-control rounded-2 border-0 bg-light py-2" required />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label htmlFor="lastName" className="form-label fw-semibold">Last Name</label>
                        <input type="text" className="form-control rounded-2 border-0 bg-light py-2" required />
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
                      <input type="email" className="form-control rounded-2 border-0 bg-light py-2" id="email" required />
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="subject" className="form-label fw-semibold">Subject</label>
                      <input type="text" className="form-control rounded-2 border-0 bg-light py-2" id="subject" required />
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="department" className="form-label fw-semibold">Department</label>
                      <select className="form-select rounded-2 border-0 bg-light py-2" id="department">
                        <option value="">Select a department</option>
                        <option value="technical">Technical Support</option>
                        <option value="billing">Billing & Payments</option>
                        <option value="sales">Sales</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="message" className="form-label fw-semibold">Message</label>
                      <textarea className="form-control rounded-2 border-0 bg-light py-2" id="message" rows="5" required></textarea>
                    </div>
                    
                    <div className="mb-4">
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="urgent" />
                        <label className="form-check-label fw-semibold" htmlFor="urgent">
                          Mark as urgent
                        </label>
                      </div>
                    </div>
                    
                    <button type="submit" className="btn btn-danger btn-lg w-100 rounded-2 py-3 fw-semibold">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5 bg-danger">
        <div className="container">
          <h2 className="text-center text-light mb-5 fw-bold">Frequently Asked Questions</h2>
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-8">
              <div className="accordion shadow-sm" id="faqAccordion">
                <div className="accordion-item border-0 rounded-3 mb-3">
                  <h3 className="accordion-header">
                    <button className="accordion-button rounded-3 bg-white text-dark fw-semibold border-0 shadow-none py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq1" aria-expanded="true">
                      How long does it take to get a response?
                    </button>
                  </h3>
                  <div id="faq1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                    <div className="accordion-body bg-white rounded-bottom-3 text-muted">
                      We typically respond to all inquiries within 2 hours during business hours. For urgent matters, please use our phone support for immediate assistance.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item border-0 rounded-3 mb-3">
                  <h3 className="accordion-header">
                    <button className="accordion-button collapsed rounded-3 bg-white text-dark fw-semibold border-0 shadow-none py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                      What information should I include in my support request?
                    </button>
                  </h3>
                  <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body bg-white rounded-bottom-3 text-muted">
                      Please include your account details, a clear description of the issue, any error messages you're receiving, and steps to reproduce the problem if applicable.
                    </div>
                  </div>
                </div>
                
                <div className="accordion-item border-0 rounded-3 mb-3">
                  <h3 className="accordion-header">
                    <button className="accordion-button collapsed rounded-3 bg-white text-dark fw-semibold border-0 shadow-none py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                      Do you offer support in languages other than English?
                    </button>
                  </h3>
                  <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body bg-white rounded-bottom-3 text-muted">
                      Yes! We offer support in Spanish, French, and German during business hours. Please specify your preferred language when contacting us.
                    </div>
                  </div>
                </div>

                <div className="accordion-item border-0 rounded-3 mb-3">
                  <h3 className="accordion-header">
                    <button className="accordion-button collapsed rounded-3 bg-white text-dark fw-semibold border-0 shadow-none py-3" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
                      What are your support hours?
                    </button>
                  </h3>
                  <div id="faq4" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body bg-white rounded-bottom-3 text-muted">
                      Phone support is available 24/7. Live chat is available from 9AM to 9PM EST. Email support is monitored around the clock with responses guaranteed within 2 hours during business hours.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="py-5 bg-dark text-white">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Additional Resources</h2>
          <div className="row g-4">
            <div className="col-6 col-md-3 text-center">
              <a href="#knowledge-base" className="text-white text-decoration-none">
                <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                  <FontAwesomeIcon icon={faEnvelope} className="fa-2x text-primary" />
                </div>
                <h5 className="fw-semibold">Knowledge Base</h5>
                <small className="text-white-50">Detailed articles & guides</small>
              </a>
            </div>
            <div className="col-6 col-md-3 text-center">
              <a href="#video-tutorials" className="text-white text-decoration-none">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                  <FontAwesomeIcon icon={faVideo} className="fa-2x text-success" />
                </div>
                <h5 className="fw-semibold">Video Tutorials</h5>
                <small className="text-white-50">Step-by-step videos</small>
              </a>
            </div>
            <div className="col-6 col-md-3 text-center">
              <a href="#community-forum" className="text-white text-decoration-none">
                <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                  <FontAwesomeIcon icon={faUsers} className="fa-2x text-warning" /> 
                </div>
                <h5 className="fw-semibold">Community Forum</h5>
                <small className="text-white-50">Connect with users</small>
              </a>
            </div>
            <div className="col-6 col-md-3 text-center">
              <a href="#status-page" className="text-white text-decoration-none">
                <div className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                  <FontAwesomeIcon icon={faChartLine} className="fa-2x text-info" />
                </div>
                <h5 className="fw-semibold">System Status</h5>
                <small className="text-white-50">Service updates</small>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white-50 py-4">
        <div className="container text-center">
          <p className="mb-0">&copy; 2024 Company Name. All rights reserved.</p>
          <p className="mb-0 small">Customer Support • Privacy Policy • Terms of Service</p>
        </div>
      </footer>
    </div>
  );
};

export default CustomerCare;