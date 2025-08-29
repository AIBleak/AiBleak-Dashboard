import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Logo from "../extra/SiteLogo";

export default function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error } = isSignUp
        ? await signUp(email, password)
        : await signIn(email, password);

      if (error) {
        setError(error.message);
      }
    } catch (err) {
      setError("An unexpected error occurred" + err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-slate-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-md w-full space-y-8'>
        <div className='text-center'>
          <div className='flex justify-center'>
            <Logo />
          </div>
          <h2 className='mt-6 text-3xl font-bold text-white'>
            AiBleak Dashboard
          </h2>
          <p className='mt-2 text-sm text-slate-400'>
            {isSignUp
              ? "Create your account"
              : "Sign in to access the cybersecurity dashboard"}
          </p>
        </div>

        <form className='mt-8 space-y-6' onSubmit={handleSubmit}>
          <div className='space-y-4'>
            <div>
              <label htmlFor='email' className='sr-only'>
                Email address
              </label>
              <input
                id='email'
                name='email'
                type='email'
                autoComplete='email'
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='relative block w-full px-3 py-3 border border-slate-700 placeholder-slate-500 text-white bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-end focus:border-primary-start focus:z-10 sm:text-sm'
                placeholder='Email address'
              />
            </div>
            <div className='relative'>
              <label htmlFor='password' className='sr-only'>
                Password
              </label>
              <input
                id='password'
                name='password'
                type={showPassword ? "text" : "password"}
                autoComplete='current-password'
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='relative block w-full px-3 py-3 pr-10 border border-slate-700 placeholder-slate-500 text-white bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-start focus:border-primary-start focus:z-10 sm:text-sm'
                placeholder='Password'
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute inset-y-0 right-0 pr-3 flex items-center'
              >
                {showPassword ? (
                  <EyeOff className='h-5 w-5 text-slate-400' />
                ) : (
                  <Eye className='h-5 w-5 text-slate-400' />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className='text-red-400 text-sm text-center bg-red-900/20 py-2 px-4 rounded-lg'>
              {error}
            </div>
          )}

          <div>
            <button
              type='submit'
              disabled={loading}
              className='group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-primary-gradient hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-end disabled:opacity-50 disabled:cursor-not-allowed transition-all'
            >
              {loading
                ? "Processing..."
                : isSignUp
                ? "Create Account"
                : "Sign In"}
            </button>
          </div>

          <div className='text-center'>
            <button
              type='button'
              onClick={() => setIsSignUp(!isSignUp)}
              className='text-sm text-red-400 hover:text-red-300 transition-colors'
            >
              {isSignUp
                ? "Already have an account? Sign in"
                : "Don't have an account? Sign up"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
