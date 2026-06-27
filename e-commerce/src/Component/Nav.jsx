
import React from 'react'

function Nav() {
    const nav = ["Home", "About", "Contact"]
    const navList = nav.map((item) => 
        <li key={item}>{item}</li>
    )
  return (
    <div className="Navv">
  <div className="navA">
    <ul>
      {navList}
    </ul>
  </div>

  <div className="navB">
    <input type="text" placeholder="Search" />
  </div>
</div>

  )
}

export default Nav
