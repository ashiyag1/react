import React from 'react'
//import Card from './card'
import User from './user'

const App = () => {
  const arr=[10,20,30,40,50];
  return (
    <div className="Parent">
      <User name={arr[0]} />
      <User name="Krishna" />
    </div>
  )
}

export default App
