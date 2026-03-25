import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AuthGuard from './guards/AuthGuard';
import GuestGuard from './guards/GuestGuard';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Cards from './pages/Cards';
import CardNew from './pages/CardNew';
import NotFound from './pages/NotFound';
import Layout from './components/layout/Layout';
import AIAssistant from './pages/AiAssistant';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<GuestGuard><Login /></GuestGuard>} />
        <Route path="/dashboard" element={<AuthGuard><Layout><Dashboard /></Layout></AuthGuard>} />
        <Route path="/cards" element={<AuthGuard><Layout><Cards /></Layout></AuthGuard>} />
        <Route path="/cards/new" element={<AuthGuard><Layout><CardNew /></Layout></AuthGuard>} />
        <Route path="/cards/edit/:id" element={<AuthGuard><Layout><CardNew /></Layout></AuthGuard>} />
        <Route path="/ai-assistant" element={<AuthGuard><Layout><AIAssistant /></Layout></AuthGuard>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
