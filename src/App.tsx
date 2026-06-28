import { Route, Routes } from 'react-router'
import './styles/App.css'
import HomePage from './pages/HomePage.tsx'
import Header from './components/Header.tsx'

function App() {
  
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" Component={HomePage} />
      </Routes>
    </>
  )
}

export default App
