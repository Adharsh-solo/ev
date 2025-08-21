import React, { useEffect, useState } from 'react'
import Background from './components/Background/Background';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
function App() {
  let heroData = [
    {text1:"Dive into",text2:"what you love"},
    {text1:"Induldge",text2:"your passion"},
    {text1:"Give in to",text2:"your passion"},
  ]
  const [heroCount,setHeroCount] = useState(0);
  const [playStatus,setPlayStatus] = useState(false)

  useEffect(()=>{
    setInterval(() => {
      setHeroCount((count)=>{return count===2?0:count+1})
    },3000);
  },[])
  return (
    <div>
      <Background playStatus = {playStatus} heroCount ={heroCount}/>
      <Navbar/>
      <Hero 
      heroData = {heroData[heroCount]}
      playStatus = {playStatus}
      setPlayStatus={setPlayStatus}
      heroCount = {heroCount }
      setHeroCount = {setHeroCount}
      />
    </div>
  )
}

export default App

