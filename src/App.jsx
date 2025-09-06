import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const incValue =()=> {
    if (count < 20) {
      setCount(count + 1);
    }
  }

  const decValue =()=> {
    if (count > 0) {
      setCount(count - 1);
    }
  }

  return (
    <>
      <h3>Counter {count}</h3>
      <button onClick={incValue}>Increase</button> <br />
      <br />
      <button onClick={decValue}>Decrease</button>
    </>
  )
}

export default App
