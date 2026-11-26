import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GravityHome from './pages/GravityHome';

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<GravityHome />} />
      <Route path="*" element={<GravityHome />} />
    </Routes>
  </BrowserRouter>
);

export default App;