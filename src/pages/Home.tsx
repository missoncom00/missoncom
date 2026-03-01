import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ArrowRight, Heart, Globe, Users } from 'lucide-react';

export default function Home() {
  const { state } = useAppContext();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://picsum.photos/seed/missioncom/1920/1080?blur=2"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-48 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            {state.content.about.vision}
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mb-10">
            {state.content.about.mission}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/about"
              className="px-8 py-3 rounded-md font-medium text-white transition-colors hover:opacity-90"
              style={{ backgroundColor: state.theme.primaryColor }}
            >
              선교회 소개
            </Link>
            <Link
              to="/donation"
              className="px-8 py-3 rounded-md font-medium bg-white text-gray-900 hover:bg-gray-100 transition-colors"
            >
              후원하기
            </Link>
          </div>
        </div>
      </section>

      {/* Ministries Summary */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">주요 사역</h2>
            <div className="w-24 h-1 mx-auto" style={{ backgroundColor: state.theme.primaryColor }}></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {state.content.ministries.slice(0, 3).map((ministry) => (
              <div key={ministry.id} className="bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img src={ministry.image} alt={ministry.title} className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{ministry.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{ministry.description}</p>
                  <Link
                    to="/ministries"
                    className="inline-flex items-center font-medium hover:underline"
                    style={{ color: state.theme.primaryColor }}
                  >
                    자세히 보기 <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News / Community Brief */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">최신 소식</h2>
              <div className="w-24 h-1" style={{ backgroundColor: state.theme.primaryColor }}></div>
            </div>
            <Link to="/activities" className="text-gray-600 hover:text-gray-900 font-medium flex items-center">
              전체보기 <ArrowRight className="ml-1 w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(state.content.activities || []).slice(0, 2).map((activity) => (
              <div key={activity.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <span className="text-sm font-medium text-gray-500 mb-2 block">{activity.date}</span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{activity.title}</h3>
                <p className="text-gray-600 line-clamp-2">{activity.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
