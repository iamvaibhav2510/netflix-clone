import React from 'react'

const PlayCard = ({ott}) => {
  return (
    <>
    <div className="card_box">
        <img src={ott.image}/>
        <div className="caption">
            <h4>{ott.title}</h4>
            <p>{ott.subtitle}</p>
            <button onClick={()=>window.open(ott.link,"_blank")} type="button" className="btn btn-danger">Click Here</button>
        </div>
    </div>
    </>
  )
}

export default PlayCard;