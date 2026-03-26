import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTopButton from './ScrollToTopButton';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Navbar />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
};

export default Layout;
