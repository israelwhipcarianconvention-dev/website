import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AllData from './pages/AllData';
import ClearingPayments from './pages/ClearingPayments';
import Register from './pages/Register';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <main className="main-content">
          <Routes>
            <Route path="/" element={<AllData />} />
            <Route path="/register" element={<Register />} />
            <Route path="/clearing-payments" element={<ClearingPayments />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
