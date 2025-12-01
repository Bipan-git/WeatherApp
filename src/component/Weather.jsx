import React from 'react'
import'./Weather.css'
import search_icon from '../assets/search-interface-symbol.png'

const Weather = () => {
  return (
    <div className='weather'>
      <div className='search-bar'>
        <input type="text" placeholder='search'/>
        <img src={search_icon} alt="" style={{height:'20px'}} /> 

      </div>      
    </div>
  )
}

export default Weather
