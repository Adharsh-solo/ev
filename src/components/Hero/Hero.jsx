import './Hero.css'
import arrow1 from '../../assets/arrow1.png'
import pause1 from '../../assets/pause1.png'
import resume1 from '../../assets/resume1.png'
function Hero({heroData,setHeroCount,heroCount,setPlayStatus,playStatus}) {
  return (
    <div className='hero'>
      <div className="hero-text">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>
      <div className="hero-explore">
        <p>Explore the features</p>
        <img src={arrow1}/>
      </div>
      <div className="hero-dot-play">
        <ul className='hero-dots'>c
       <li onClick={()=>{setHeroCount(0)}} className={heroCount==0 ? "hero-dot orange":"hero-dot"}></li>
       <li onClick={()=>{setHeroCount(1)}} className={heroCount==1 ? "hero-dot orange":"hero-dot"}></li>
       <li onClick={()=>{setHeroCount(2)}} className={heroCount==2 ? "hero-dot orange":"hero-dot"}></li>
        </ul>
        <div className="hero-play">
            <img onClick={()=>setPlayStatus(playStatus==false)} src={playStatus?pause1:resume1}/>
            <p>See the video</p>
        </div>
      </div>
    </div>
  )
}

export default Hero
