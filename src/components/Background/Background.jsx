import React from 'react'
import './Background.css'
import video1 from '../../assets/video1.mp4'
import img1 from '../../assets/img1.jpg'
import img2 from '../../assets/img2.jpg'
import img3 from '../../assets/img3.jpg'
function Background({playStatus,heroCount}) {
  if(playStatus==true){
    return(
        <video className='background' autoPlay loop muted src={video1}></video>
    )
  }
  else if(heroCount===0){
    return <img src={img1} className='background fade-in'/>
  }
   else if(heroCount===1){
    return <img src={img2} className='background fade-in'/>
  }
   else if(heroCount===2){
    return <img src={img3} className='background fade-in'/>
  }
}

export default Background
