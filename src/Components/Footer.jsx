import React,{ useState } from 'react'

const Footer = () => {
    const [email,setEmail]=useState('');

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert(`Get started with email: ${email}`);
        setEmail('');
    }
  return (
    <>
    <p className='text-center fs-4 pt-5'>&copy; 2025 MoviesFlix  All Right Reserved</p>
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="fs-1 badge text-danger mb-3">Featured</span><hr/>
                <h3 className="text-danger card-title mb-3">Special title treatment</h3>
                <p className="fs-5 card-text text-muted">
                  With supporting text below as a natural lead-in to additional content.
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="mt-4">
                <div className="mb-3">
                  <label htmlFor="emailInput" className="form-label">Email address</label>
                  <input 
                    type="email" 
                    className="form-control my-cutom-input" 
                    value={email} 
                    placeholder="Enter your email" onChange={(e)=>setEmail(e.target.value)} required
                  />
                </div>
                <button type="submit" className="btn btn-danger w-100">
                  Get Started
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Footer