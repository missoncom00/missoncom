import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useAppContext } from '../context/AppContext';

export default function Layout() {
  const { state } = useAppContext();

  return (
    <div className={`min-h-screen flex flex-col ${state.theme.font}`}>
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
