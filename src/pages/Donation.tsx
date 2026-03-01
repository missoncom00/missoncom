import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Heart, CreditCard, Landmark } from 'lucide-react';

export default function Donation() {
  const { state } = useAppContext();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">후원 안내</h1>
          <div className="w-24 h-1 mx-auto" style={{ backgroundColor: state.theme.primaryColor }}></div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <Heart className="w-16 h-16 mx-auto mb-6" style={{ color: state.theme.primaryColor }} />
          <h2 className="text-3xl font-bold text-gray-900 mb-6">여러분의 후원이 선교의 씨앗이 됩니다</h2>
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            미션컴의 모든 사역은 동역자 여러분의 기도와 후원으로 이루어집니다.
            보내주신 후원금은 국내외 캠퍼스 사역과 단기 선교를 위해 투명하게 사용됩니다.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          {/* Regular Donation */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-6" style={{ backgroundColor: `${state.theme.primaryColor}10` }}>
              <CreditCard className="w-8 h-8" style={{ color: state.theme.primaryColor }} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">정기 후원 (CMS)</h3>
            <p className="text-gray-600 mb-6">
              매월 정해진 금액을 자동으로 후원하실 수 있습니다.
            </p>
            <button
              className="mt-auto w-full py-4 rounded-lg font-bold text-white transition-colors hover:opacity-90 shadow-md"
              style={{ backgroundColor: state.theme.primaryColor }}
            >
              정기 후원 신청하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
