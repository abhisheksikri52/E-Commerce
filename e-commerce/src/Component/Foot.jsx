import React from 'react'
import SocialIcons from '../Component/SocialIcons'

function Foot() {
  return (
    <div className='foot'>
        <div className="foot1">
            <h3>Terms And Conditions</h3>
            <p>lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet lorem ipsum dolor sit amet</p>
                
        
            
        </div>
        <div className="foot2">
            <h3>Privacy Policy</h3>
            <p>Data Security:</p>
            <p>Third-Party Services:</p>
            <p>We value your privacy:</p>
        </div>
        <div className="foot3">
            <h3>Follow Us</h3>
            <SocialIcons />
        </div>
      
    </div>
  )
}

export default Foot
