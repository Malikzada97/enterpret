import React from 'react';
import { Link } from 'react-router-dom';
import { EnterpretLogo, GoogleLogo, MailIcon, LockIcon } from '../components/icons/Icons';

const SignInPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#111118] flex items-center justify-center p-4">
      <div className="w-full max-w-[380px] bg-[#1c1b2f] border border-[#333147] rounded-lg p-8 text-gray-200">
        <div className="text-center mb-8">
          <p className="text-gray-400 mb-2">Welcome to</p>
          <Link to="/" className="flex items-center justify-center gap-2 text-2xl font-bold">
            <EnterpretLogo />
            <span className="font-semibold text-white">Enterpret</span>
          </Link>
        </div>

        <button className="w-full flex items-center justify-center gap-3 py-2.5 px-4 border border-[#333147] rounded-md text-sm font-semibold hover:bg-white/5 transition-colors mb-6">
          <GoogleLogo />
          SIGN IN WITH GOOGLE
        </button>

        <div className="flex items-center justify-start gap-8 mb-6 text-sm font-semibold text-gray-500 border-b border-[#333147]">
          <div className="relative text-white py-2">
            SIGN IN
            <div className="absolute -bottom-px left-0 w-full h-0.5 bg-purple-500"></div>
          </div>
          <button className="hover:text-white transition-colors py-2">REGISTER</button>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-gray-400 mb-1.5">
              Email Address *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <MailIcon />
              </span>
              <input
                type="email"
                id="email"
                placeholder="Enter email address"
                className="w-full bg-[#111118] border border-[#333147] rounded-md py-2.5 pl-10 pr-4 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-medium text-gray-400 mb-1.5">
              Password *
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                <LockIcon />
              </span>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                className="w-full bg-[#111118] border border-[#333147] rounded-md py-2.5 pl-10 pr-4 text-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
          </div>

          <div className="text-right">
            <a href="#" className="text-xs text-blue-400 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-[#b9b1ff] text-black font-bold py-3 rounded-md text-sm hover:bg-opacity-90 transition-colors mt-2 !mb-4"
          >
            SIGN IN
          </button>
        </form>

        <button className="w-full mt-2 py-2.5 px-4 border border-[#333147] rounded-md text-sm font-semibold hover:bg-white/5 transition-colors">
          SIGN IN WITH SSO
        </button>
      </div>
    </div>
  );
};

export default SignInPage;