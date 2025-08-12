import React from 'react'
import './Samebutton.css'

function Samebutton({textb,colorl}) {


  return (
    <div style={{width:"100%"}}>
        <button className='bord-hover' style={{backgroundColor : colorl}}>{textb}</button>
    </div>
  )

}

export default Samebutton