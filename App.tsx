
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { SiteProvider } from './context/SiteContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Programs from './pages/Programs';
import BlogDetail from './pages/BlogDetail';
import NewsList from './pages/NewsList';
import Gallery from './pages/Gallery';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ELearning from './pages/ELearning';
import SPMB from './pages/SPMB';

const App: React.FC = () => {
  return (
    <SiteProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Routes>
            {/* Admin routes don't use standard Navbar/Footer */}
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<AdminDashboard />} />
            
            {/* Public routes */}
            <Route path="*" element={
              <>
                <Navbar />
                <main className="flex-grow pt-20">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/profil" element={<Profile />} />
                    <Route path="/akademik" element={<Programs />} />
                    <Route path="/berita" element={<NewsList />} />
                    <Route path="/blog/:id" element={<BlogDetail />} />
                    <Route path="/galeri" element={<Gallery />} />
                    <Route path="/elearning" element={<ELearning />} />
                    <Route path="/spmb" element={<SPMB />} />
                  </Routes>
                </main>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </Router>
    </SiteProvider>
  );
};

export default App;
