
import MainContainer from './components/container/MainContainer'
import Footer from "./components/layout/footer/Footer.jsx"
import Navbar from "./components/layout/header/Navbar.jsx"
import ExpenseProvider from './context/ExpenseProvider.jsx'
import './index.css'
function App() {
 return (
    <>
    
      <ExpenseProvider>
        <Navbar />
        <MainContainer />
        <Footer />
      </ExpenseProvider>
    </>
  )
}

export default App
