import React from 'react';
import UserHeader from '../components/user/UserHeader';
import Footer from '../components/user/Footer';

export default function UserLayout({ children }) {
  return (
    <div className="user-layout min-h-screen flex flex-col bg-orange-50">
      <UserHeader />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
