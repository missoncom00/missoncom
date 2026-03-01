import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Instagram, Youtube, Mail, BookOpen } from 'lucide-react';

export default function Footer() {
  const { state, isAdmin, setIsAdmin } = useAppContext();
  const navigate = useNavigate();

  const handleAdminClick = () => {
    if (isAdmin) {
      // Already logged in, go to dashboard
      navigate('/admin');
    } else {
      // Open login modal (we'll implement this via state or route)
      navigate('/admin-login');
    }
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & Social */}
          <div className="col-span-1">
            {state.siteInfo.logo ? (
              <img className="h-8 w-auto mb-4" src={state.siteInfo.logo} alt={state.siteInfo.name} referrerPolicy="no-referrer" />
            ) : (
              <span className="font-bold text-xl mb-4 block" style={{ color: state.theme.primaryColor }}>
                {state.siteInfo.name}
              </span>
            )}
            <p className="text-gray-500 text-sm mb-4">
              {state.content.about.vision}
            </p>
            <div className="flex space-x-4">
              {state.siteInfo.instagramUrl && (
                <a href={state.siteInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500">
                  <span className="sr-only">Instagram</span>
                  <Instagram className="h-6 w-6" />
                </a>
              )}
              {state.siteInfo.youtubeUrl && (
                <a href={state.siteInfo.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500">
                  <span className="sr-only">YouTube</span>
                  <Youtube className="h-6 w-6" />
                </a>
              )}
              {state.siteInfo.blogUrl && (
                <a href={state.siteInfo.blogUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-500">
                  <span className="sr-only">Blog</span>
                  <BookOpen className="h-6 w-6" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
              바로가기
            </h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-base text-gray-500 hover:text-gray-900">선교회 소개</Link></li>
              <li><Link to="/ministries" className="text-base text-gray-500 hover:text-gray-900">사역 안내</Link></li>
              <li><Link to="/donation" className="text-base text-gray-500 hover:text-gray-900">후원 안내</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          {state.visibility.contactSection && (
            <div className="col-span-1">
              <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase mb-4">
                문의 및 연락처
              </h3>
              <ul className="space-y-2 text-sm text-gray-500">
                {state.visibility.email && (
                  <li>
                    <a
                      href={`mailto:${state.siteInfo.email}`}
                      className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                    >
                      <Mail className="mr-1.5 h-4 w-4" />
                      문의하기
                    </a>
                  </li>
                )}
                {state.visibility.phone && (
                  <li>연락처: {state.siteInfo.phone}</li>
                )}
                <li>주소: {state.siteInfo.address}</li>
                {state.visibility.donationAccount && (
                  <li className="pt-2 border-t border-gray-200 mt-2">
                    <span className="font-medium text-gray-700">후원계좌:</span><br />
                    {state.siteInfo.donationAccount}
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 flex items-center justify-between">
          <p className="text-base text-gray-400">
            &copy; 2020 {state.siteInfo.name}. All rights reserved.
          </p>
          <button
            onClick={handleAdminClick}
            className="text-xs text-gray-300 hover:text-gray-500 transition-colors"
          >
            관리자 대시보드
          </button>
        </div>
      </div>
    </footer>
  );
}
