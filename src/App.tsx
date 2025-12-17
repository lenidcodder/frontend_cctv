import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Cameras from './pages/Cameras';
import Videos from './pages/Videos';
import AI from './pages/AI';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import { OverlayProvider } from './context/OverlayContext';

function App() {
  return (
    <BrowserRouter>
      <OverlayProvider>
        <Routes>
          {/* Login page without layout */}
          <Route path="/" element={<Login />} />
          
          {/* Pages with layout */}
          <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
          <Route path="/cameras" element={<Layout><Cameras /></Layout>} />
          <Route path="/videos" element={<Layout><Videos /></Layout>} />
          <Route path="/ai" element={<Layout><AI /></Layout>} />
          <Route path="/profile" element={<Layout><Profile /></Layout>} />
          
          {/* 404 page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </OverlayProvider>
    </BrowserRouter>
  );
}

export default App
