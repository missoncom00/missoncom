import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Users } from 'lucide-react';

export default function Partners() {
  const { state } = useAppContext();

  // Group partners by category
  const groupedPartners = state.content.partners.reduce((acc, partner) => {
    if (!acc[partner.category]) {
      acc[partner.category] = [];
    }
    acc[partner.category].push(partner);
    return acc;
  }, {} as Record<string, typeof state.content.partners>);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">함께하는 업체 및 총회</h1>
          <div className="w-24 h-1 mx-auto" style={{ backgroundColor: state.theme.primaryColor }}></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <Users className="w-16 h-16 mx-auto mb-6" style={{ color: state.theme.primaryColor }} />
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            미션컴과 함께 하나님 나라를 세워가는 귀한 동역자들을 소개합니다.
          </p>
        </div>

        <div className="space-y-20">
          {Object.entries(groupedPartners).map(([category, partners]) => (
            <section key={category}>
              <h2 className="text-2xl font-bold text-gray-900 mb-8 pb-4 border-b-2 border-gray-200 inline-block" style={{ borderBottomColor: state.theme.primaryColor }}>
                {category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {(partners as typeof state.content.partners).map((partner) => {
                  const CardContent = () => (
                    <>
                      <div className="h-48 bg-gray-100 flex items-center justify-center p-6">
                        {partner.image ? (
                          <img src={partner.image} alt={partner.name} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                        ) : (
                          <span className="text-gray-400 font-medium">로고 없음</span>
                        )}
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{partner.name}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {partner.description}
                        </p>
                      </div>
                    </>
                  );

                  return partner.url ? (
                    <a 
                      key={partner.id} 
                      href={partner.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow block"
                    >
                      <CardContent />
                    </a>
                  ) : (
                    <div key={partner.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                      <CardContent />
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
