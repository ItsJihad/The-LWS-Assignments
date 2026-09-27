import { useState } from 'react'
import data from '../public/data.js'
import MainContainer from './components/container/MainContainer'
import Footer from "./components/layout/footer/Footer.jsx"
import Navbar from "./components/layout/header/Navbar.jsx"
import './index.css'
function App() {
  const [expense, setExpense] = useState(data[0])
  const [summary, setSummary] = useState(data[1])

  console.log(expense);

  return (
    <>
      <Navbar />
      <MainContainer {...{ expense, setExpense }} {...{ summary, setSummary }} />
      <Footer />
    </>
  )
}

export default App
