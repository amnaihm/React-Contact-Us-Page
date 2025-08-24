import { useState } from 'react'
import Contact from './components/Contact-Header/Contact'
import Form from './components/Form/Form'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Contact />
      <Form />
    </div>
  )
}

export default App
