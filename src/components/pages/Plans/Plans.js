import React from 'react'
import './Plans.css'

function Plans() {
  const pricingData = [{
    title:"Regular Member",
    price:"Rs.0",
    duration:"/month",
    color:"#fff",
    features:[
      'Unlimited access to all courses',
      'Customer Support',
      'Personal Mentor',
      'Standard options',
      '5 classes per week'
    ]
  },{
    title:"Premium Member",
    price:"Rs.2999",
    duration:"/month",
    color:"#6f55f2",
    features:[
      'Unlimited access to all courses',
      'Customer Support',
      'Personal Mentor',
      'Standard options',
      '5 classes per week'
    ]
  },{
    title:"Standard Member",
    price:"Rs.1999",
    duration:"/month",
    color:"#fff",
    features:[
      'Unlimited access to all courses',
      'Customer Support',
      'Personal Mentor',
      'Standard options',
      '5 classes per week'
    ]
  }]
  return (
    <div className="container">
      <div className="pricing_top">
<h2 className='section_title'>Premium Pricing Plan</h2>
<p>Unlock elite tech services with our Premium Plan and soar ahead of the competition</p>
      </div>
      <div className="pricing_wrapper">
        {
          pricingData.map((princingItem, index)=>(
            <div className="pricing_item" key={index}>
              <div className="pricing_card-top" style={{background:princingItem.color}}>
                <h2 className='section-title'>{princingItem.title}</h2>
                <h2 className='pricing_section_title'>{princingItem.price}<span>{princingItem.duration}</span></h2>
              </div>
              <div className="services">
                <ul>
                  {princingItem.features.map((feature, index)=>(
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                <button className='register-btn'>Join</button>
              </div>

            </div>
          ))
        }

      </div>
    </div>
  )
}

export default Plans
