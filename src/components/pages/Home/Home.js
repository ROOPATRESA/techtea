import React from 'react'
import meta from '../../../assets/img/meta.jpeg'
import { AiOutlineWhatsApp } from 'react-icons/ai';
import Courses from '../Courses/Courses'
import './Home.css'
import Community from '../Community/Community';
import Plans from '../Plans/Plans';

function Home() {
  const handleClick = () => {
    window.open('https://forms.gle/3b1d8Z2a4c5f6g7y9', '_blank');
  }

  return (
    <>
    <section>
      <div className="container">
        <div className="home-container">
          <div className="home-content">
            <h2 className="section-title">Learn Everything For Free!!</h2>
            <p>
              Master Trending Technologies with Techtea AI, Invest Your Time and return skills
            </p>
            <div className="home-btns">
              <button className="register-btn" onClick={handleClick}>
                Get Started
              </button>
              <button className="register-btn" onClick={handleClick}>
                Watch Now!
              </button>
            </div>
          </div>

          <div className="home-img">
            <div className="home-img-wrapper">
              <div className="box-01">
                <div className="box-img">
                  <img src={meta} alt="meta" />
                </div>
              </div>

              <div className="whatsapp-container">
                <h5>500 + students</h5>
                <AiOutlineWhatsApp color="green" />
              </div>

              <div className="support">
                <h5>Active Support</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <Courses/>
    <Community/>
    <Plans/>
    </>
  );
}

export default Home;
