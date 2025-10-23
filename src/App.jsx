import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Navb from './Navb';
import Modifier from './Modifier';
function App() {

  return (
    <>
      <BrowserRouter>
      <Navb />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modifier/:id" element={<Modifier />} />
        <Route path="*" element={ <h1>Eror</h1> } />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
