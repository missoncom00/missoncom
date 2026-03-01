import React from 'react';
import { useAppContext } from '../context/AppContext';

export default function About() {
  const { state } = useAppContext();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">선교회 소개</h1>
          <div className="w-24 h-1 mx-auto" style={{ backgroundColor: state.theme.primaryColor }}></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-32">
        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">비전 (Vision)</h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              {state.content.about.vision}
            </p>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">사명 (Mission)</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              {state.content.about.mission}
            </p>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gray-100 transform translate-x-4 translate-y-4 rounded-2xl"></div>
            <img
              src="https://picsum.photos/seed/about/800/800"
              alt="About Us"
              className="relative rounded-2xl shadow-lg w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* History */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">연혁</h2>
            <div className="w-24 h-1 mx-auto" style={{ backgroundColor: state.theme.primaryColor }}></div>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {state.content.history.map((item, index) => (
                <div key={item.id} className="flex flex-col sm:flex-row items-start sm:items-center">
                  <div className="flex-shrink-0 w-32 font-bold text-xl mb-2 sm:mb-0" style={{ color: state.theme.primaryColor }}>
                    {item.year}
                  </div>
                  <div className="flex-grow pl-0 sm:pl-8 border-l-0 sm:border-l-2 border-gray-200 py-2">
                    <p className="text-lg text-gray-700">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Organization Chart */}
        <section>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">조직도</h2>
            <div className="w-24 h-1 mx-auto" style={{ backgroundColor: state.theme.primaryColor }}></div>
          </div>
          <div className="max-w-4xl mx-auto flex justify-center">
            {state.content.organization ? (
              <img
                src={state.content.organization}
                alt="Organization Chart"
                className="max-w-full h-auto rounded-lg shadow-sm"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
                조직도 이미지가 등록되지 않았습니다.
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
