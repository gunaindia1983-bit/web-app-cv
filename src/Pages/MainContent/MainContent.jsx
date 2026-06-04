import React from 'react'
import './MainContent.css'

const MainContent = () => {
  return (
    <div className="main">
      <h2>Main content</h2>
    <p>Scroll down the page!</p>
    <h3>How to recreate this</h3>
    <p>
      Position the columns with flex. Then apply two lines of CSS to the sidebar to make it sticky:
    </p>
    <p>
    Include <code>position: -webkit-sticky;</code> for Safari.
    </p>
      
    </div>
  )
}

export default MainContent
