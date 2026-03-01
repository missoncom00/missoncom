import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Calendar, User } from 'lucide-react';

export default function Activities() {
  const { state } = useAppContext();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">활동내역</h1>
          <div className="w-24 h-1 mx-auto" style={{ backgroundColor: state.theme.primaryColor }}></div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Post List */}
        <div className="space-y-8">
          {(state.content.activities || []).map((activity) => (
            <article key={activity.id} className="bg-white shadow-sm rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
              {activity.image && (
                <div className="w-full h-64 md:h-96 overflow-hidden">
                  <img src={activity.image} alt={activity.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              )}
              <div className="p-6 md:p-8">
                <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {activity.date}
                  </div>
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {activity.author}
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{activity.title}</h2>
                <div className="prose max-w-none text-gray-600 whitespace-pre-wrap">
                  {activity.content}
                </div>
              </div>
            </article>
          ))}
          
          {(!state.content.activities || state.content.activities.length === 0) && (
            <div className="text-center py-20 text-gray-500">
              등록된 활동내역이 없습니다.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
