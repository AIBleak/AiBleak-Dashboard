import React from "react";
import { LogOut, User } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Logo from "../extra/SiteLogo";

export default function Header() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <header className='fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-slate-700 px-6 py-4'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center space-x-4'>
          {/* <Logo /> */}
          <div>
            <h1 className='text-xl font-bold text-white'>AiBleak</h1>
            <p className='text-sm text-slate-400'>
              Offensive AI Cybersecurity Dashboard
            </p>
          </div>
        </div>

        <div className='flex items-center space-x-4'>
          <div className='flex items-center space-x-2'>
            <User className='h-5 w-5 text-slate-400' />
            <span className='text-sm text-white'>{user?.email}</span>
          </div>
          <button
            onClick={handleSignOut}
            className='flex items-center space-x-2 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors'
          >
            <LogOut className='h-4 w-4' />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
