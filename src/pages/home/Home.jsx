import React from 'react'
import { HomeSection, Wrapper } from './home.styles'

import { FaTelegram } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

// import Lazizjon from "./assets/Lazizjon_2.png"
import Lazizjon3 from "./assets/lazizjon3.png"

const Home = () => {
  return (
    <HomeSection>
      <Wrapper>
        <img src={Lazizjon3} alt="Maxmudjonov Lazizjon" />
        <div className="name">
          <h2>Maxmudjonov Lazizjon</h2>
          <p>I am Web Developer</p>
        </div>
        <div className="icons">
          {/* Telegram Havolasi */}
          <a href="https://t.me/azimjonovich_13" target="_blank" rel="noreferrer">
            <FaTelegram className='icon' />
          </a>

          {/* Instagram Havolasi */}
          <a href="https://instagram.com/maxmudjonovlazizjon" target="_blank" rel="noreferrer">
            <FaInstagram className='icon'/>
          </a>

          {/* GitHub Havolasi */}
          <a href="https://github.com/MLazizjon" target="_blank" rel="noreferrer">
            <FaGithub className='icon'/>
          </a>
        </div>
      </Wrapper>
    </HomeSection>
  )
}

export default Home