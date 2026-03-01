import React from 'react';
import { useAppContext } from '../context/AppContext';

export default function Ministries() {
  const { state } = useAppContext();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">사역 안내</h1>
          <div className="w-24 h-1 mx-auto" style={{ backgroundColor: state.theme.primaryColor }}></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-24">
          {state.content.ministries.map((ministry, index) => (
            <div key={ministry.id} className={`flex flex-col md:flex-row gap-12 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="flex-1">
                <img
                  src={ministry.image}
                  alt={ministry.title}
                  className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 space-y-6">
                <h2 className="text-3xl font-bold text-gray-900">{ministry.title}</h2>
                <div className="w-16 h-1" style={{ backgroundColor: state.theme.primaryColor }}></div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {ministry.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
