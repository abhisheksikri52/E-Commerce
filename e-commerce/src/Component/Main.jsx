import React from 'react'
import img from '../assets/image1.jpeg'
function Main() {
  return (
        <div className='main'>
        

            <div className='MainA'> 
                <h1>Welcome to Our Website</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem repellendus similique veritatis quae, eos, velit nemo sunt tenetur, incidunt a possimus voluptatum quasi.
            </p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. .</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem repellendus similique veritatis quae, eos, velit nemo sunt tenetur, incidunt a possimus voluptatum quasi.
            </p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem repellendus similique veritatis quae, eos, velit nemo sunt tenetur, incidunt a possimus voluptatum quasi.
            </p>
            <button>Know More</button>
        </div>
        <div className='MainB'>
            <img src={img} alt="Hero" style={{ width: '100%', height: '50vh', borderRadius: '5px',  boxShadow: '5px 8px 16px rgba(2, 3, 4, 1)' }} />

        </div>
      
    </div>
  )
}

export default Main
