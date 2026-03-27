import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AppBar from './components/AppBar'
import Home from './pages/Home'
import Login from './pages/Login'

function App() {

  return (
    <Router>
      <div className='container'>
        <AppBar />
        <main>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
