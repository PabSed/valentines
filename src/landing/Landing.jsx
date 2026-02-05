import React from 'react'
import './Landing.css'
import {Link}  from 'react-router-dom'

const Landing = () => {
  return (
    <>
        <div className="landingbox">
            <div className="messagebox">
              <h2>Will you be my Valentine?</h2>
              <Link to = 'https://wa.me/27818552670'>Response</Link>
            </div>
        </div>
    </>
  )
}

export default Landing