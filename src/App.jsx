import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Hero from './components/Hero';
import PortfolioGrid from './components/PortfolioGrid';
import Team from './components/Team';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import Login from './pages/Login';
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import PortfolioManager from './pages/admin/PortfolioManager';
import UserManager from './pages/admin/UserManager';
import Messages from './pages/admin/Messages';
import Settings from './pages/admin/Settings';
import TestimonialManager from './pages/admin/TestimonialManager';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={
        <Layout>
          <section id="hero"><Hero /></section>
          <section id="portfolio" className="py-20 bg-slate-950"><PortfolioGrid /></section>
          <section id="testimonials" className="py-20 bg-slate-900"><Testimonials /></section>
          <section id="team" className="py-20 bg-slate-950"><Team /></section>
          <section id="contact" className="py-20 bg-slate-900"><Contact /></section>
        </Layout>
      } />

      {/* Admin Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="portfolio" element={<PortfolioManager />} />
        <Route path="users" element={<UserManager />} />
        <Route path="messages" element={<Messages />} />
        <Route path="settings" element={<Settings />} />
        <Route path="testimonials" element={<TestimonialManager />} />
      </Route>
    </Routes>
  );
}

export default App;
