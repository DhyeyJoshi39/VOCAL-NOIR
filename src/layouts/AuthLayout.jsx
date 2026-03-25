import React from 'react';
import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="auth-layout min-h-screen w-full bg-[#0e0e0e] text-white">
      <Outlet />
    </div>
  );
}
