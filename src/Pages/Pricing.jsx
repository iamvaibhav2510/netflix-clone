import React from 'react';

const Pricing = () => {
  return (
    <div className="container text-center text-light">
      <h1 className="display-4 mt-5">Pricing Plans</h1>
      <p className="lead">Choose a plan that fits your entertainment needs.</p>
      
      {/* Spacing and cards section */}
      <div className="row mt-5 g-4">
        {/* Basic Plan */}
        <div className="col-md-4">
          <div className="card h-100 bg-danger border-danger">
            <div className="card-header py-4">
              <h4 className="my-0 fw-normal text-light">Basic</h4>
            </div>
            <div className="card-body d-flex flex-column">
              <h1 className="card-title pricing-card-title text-light">$9.99<small className="text-light fw-light">/month</small></h1>
              <ul className="list-unstyled mt-3 mb-4 flex-grow-1">
                <li className="mb-2 text-light">✓ 720p Streaming</li>
                <li className="mb-2 text-light">✓ Single Device</li>
                <li className="mb-2 text-light">✓ Limited Content</li>
                <li className="mb-2 text-light">✗ No Downloads</li>
                <li className="mb-2 text-light">✗ No 4K</li>
              </ul>
              <button type="button" className="btn btn-lg btn-light w-100 mt-auto">
                Get Started
              </button>
            </div>
          </div>
        </div>

        {/* Standard Plan - Featured */}
        <div className="col-md-4">
          <div className="card h-100 bg-primary border-primary shadow-lg">
            <div className="card-header bg-primary py-4 border-bottom-0">
              <h4 className="my-0 fw-normal text-white">Standard</h4>
              <span className="badge bg-warning text-dark mt-2">Most Popular</span>
            </div>
            <div className="card-body d-flex flex-column">
              <h1 className="card-title pricing-card-title text-white">$14.99<small className="text-light fw-light">/month</small></h1>
              <ul className="list-unstyled mt-3 mb-4 flex-grow-1 text-light">
                <li className="mb-2">✓ 1080p Streaming</li>
                <li className="mb-2">✓ 2 Devices Simultaneous</li>
                <li className="mb-2">✓ Full Content Library</li>
                <li className="mb-2">✓ Limited Downloads</li>
                <li className="mb-2">✗ No 4K</li>
              </ul>
              <button type="button" className="btn btn-lg btn-light w-100 mt-auto">
                Get Started
              </button>
            </div>
          </div>
        </div>

        {/* Premium Plan */}
        <div className="col-md-4">
          <div className="card h-100 bg-success border-success">
            <div className="card-header bg-success py-4">
              <h4 className="my-0 fw-normal text-light">Premium</h4>
            </div>
            <div className="card-body d-flex flex-column">
              <h1 className="card-title pricing-card-title text-light">$19.99<small className="text-light fw-light">/month</small></h1>
              <ul className="list-unstyled mt-3 mb-4 flex-grow-1 text-light">
                <li className="mb-2">✓ 4K Ultra HD Streaming</li>
                <li className="mb-2">✓ 4 Devices Simultaneous</li>
                <li className="mb-2">✓ Full Content Library</li>
                <li className="mb-2">✓ Unlimited Downloads</li>
                <li className="mb-2">✓ Dolby Atmos Sound</li>
              </ul>
              <button type="button" className="btn btn-lg btn-light w-100 mt-auto">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional spacing at bottom */}
      <div className="mb-5"></div>
    </div>
  );
};

export default Pricing;