import React from 'react'
import Background from './Components/Background'
import Foreground from './Components/Foreground'

const App = () => {
  return (
    <div>
     <div className="relative w-full h-screen bg-zinc-800">
        <Background />
        <Foreground /> 
     </div>
    </div>
  )
}

export default App
