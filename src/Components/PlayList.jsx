import React from 'react'
import PlayData from './PlayData';
import PlayCard from './PlayCard';

const MoviePlay = () => {
  return (
    <>
    <section id='play'>
      <h1 className='text-light p-2 text-center display-3 mt-3'>WebSeries and Shows</h1>
      <div className="container">
        <div className="flex-box">
          {PlayData.map((ott)=>(
                <PlayCard key={ott.id} ott={ott}/>
            ))}
        </div>
      </div>
    </section>
    </>
  )
}

export default MoviePlay;