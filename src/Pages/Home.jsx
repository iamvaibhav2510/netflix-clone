import React from 'react'
import myImage from '../assets/netflix background image.jpg'

const Home = () => {
  return (
    <>
    <div className="container text-light text-center">
      <h1 className='display-1 mt-4 p-5 text-decoration-underline'>Welcome to Movies Flix</h1>
      <img className='my-image' src={myImage} width={200} height={200} alt="background_image" />
    </div>
    </>
  )
}

export default Home;