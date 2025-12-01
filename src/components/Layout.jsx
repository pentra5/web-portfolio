import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-cyan-500 selection:text-cyan-950">
            <Navbar />
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
                {children}
            </main>
            <footer className="py-6 text-center text-slate-500 text-sm">
                © {new Date().getFullYear()} Team Portfolio. All rights reserved.
            </footer>
        </div>
    );
};

export default Layout;
