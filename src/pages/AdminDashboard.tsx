import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Save, LogOut, Settings, Info, Users, BookOpen, Image as ImageIcon, LayoutDashboard, Database, Home, Edit3 } from 'lucide-react';

export default function AdminDashboard() {
  const { state, setState, isAdmin, setIsAdmin } = useAppContext();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('theme');
  const [tempState, setTempState] = useState(state);
  const [isSaved, setIsSaved] = useState(false);

  if (!isAdmin) {
    navigate('/admin-login');
    return null;
  }

  const handleSave = () => {
    setState(tempState);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleLogout = () => {
    setIsAdmin(false);
    navigate('/');
  };

  const handleGoHome = () => {
    navigate('/');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: string, index?: number) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'image/jpeg' || file.type === 'image/png') {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (field === 'logo') {
            setTempState({ ...tempState, siteInfo: { ...tempState.siteInfo, logo: reader.result as string } });
          } else if (field === 'organization') {
            setTempState({ ...tempState, content: { ...tempState.content, organization: reader.result as string } });
          } else if (field === 'ministry' && index !== undefined) {
            const newMinistries = [...tempState.content.ministries];
            newMinistries[index].image = reader.result as string;
            setTempState({ ...tempState, content: { ...tempState.content, ministries: newMinistries } });
          } else if (field === 'partner' && index !== undefined) {
            const newPartners = [...tempState.content.partners];
            newPartners[index].image = reader.result as string;
            setTempState({ ...tempState, content: { ...tempState.content, partners: newPartners } });
          } else if (field === 'activity' && index !== undefined) {
            const newActivities = [...tempState.content.activities];
            newActivities[index].image = reader.result as string;
            setTempState({ ...tempState, content: { ...tempState.content, activities: newActivities } });
          }
        };
        reader.readAsDataURL(file);
      } else {
        alert('PNG 또는 JPG 파일만 업로드 가능합니다.');
      }
    }
  };

  const tabs = [
    { id: 'theme', name: '테마 및 로고', icon: <Settings className="w-5 h-5 mr-2" /> },
    { id: 'info', name: '정보 및 연락처', icon: <Info className="w-5 h-5 mr-2" /> },
    { id: 'about', name: '선교회 소개', icon: <BookOpen className="w-5 h-5 mr-2" /> },
    { id: 'ministries', name: '주요 사역 안내', icon: <LayoutDashboard className="w-5 h-5 mr-2" /> },
    { id: 'activities', name: '활동내역 관리', icon: <Edit3 className="w-5 h-5 mr-2" /> },
    { id: 'history', name: '연혁 및 조직도', icon: <Database className="w-5 h-5 mr-2" /> },
    { id: 'partners', name: '파트너 관리', icon: <Users className="w-5 h-5 mr-2" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">관리자 대시보드</h2>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                activeTab === tab.id
                  ? 'bg-green-50 text-green-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
              style={activeTab === tab.id ? { color: state.theme.primaryColor, backgroundColor: `${state.theme.primaryColor}10` } : {}}
            >
              {tab.icon}
              {tab.name}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-200 space-y-2">
          <button
            onClick={handleGoHome}
            className="w-full flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          >
            <Home className="w-5 h-5 mr-2" />
            홈으로 돌아가기
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            <LogOut className="w-5 h-5 mr-2" />
            로그아웃
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm z-10">
          <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">
              {tabs.find(t => t.id === activeTab)?.name}
            </h1>
            <div className="flex items-center space-x-4">
              {isSaved && <span className="text-sm text-green-600 font-medium">저장되었습니다!</span>}
              <button
                onClick={handleSave}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                style={{ backgroundColor: state.theme.primaryColor }}
              >
                <Save className="w-4 h-4 mr-2" />
                저장하기
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
            
            {/* Theme & Logo Tab */}
            {activeTab === 'theme' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">포인트 컬러</label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="color"
                      value={tempState.theme.primaryColor}
                      onChange={(e) => setTempState({ ...tempState, theme: { ...tempState.theme, primaryColor: e.target.value } })}
                      className="h-10 w-20 p-1 border border-gray-300 rounded-md"
                    />
                    <span className="text-sm text-gray-500">{tempState.theme.primaryColor}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">로고 이미지 업로드 (PNG, JPG)</label>
                  <div className="mt-1 flex items-center space-x-4">
                    {tempState.siteInfo.logo && (
                      <img src={tempState.siteInfo.logo} alt="Logo Preview" className="h-12 w-auto object-contain border p-1 rounded" />
                    )}
                    <label className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                      <span>이미지 선택</span>
                      <input type="file" className="sr-only" accept="image/png, image/jpeg" onChange={(e) => handleImageUpload(e, 'logo')} />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Info & Contact Tab */}
            {activeTab === 'info' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">사이트 이름</label>
                  <input
                    type="text"
                    value={tempState.siteInfo.name}
                    onChange={(e) => setTempState({ ...tempState, siteInfo: { ...tempState.siteInfo, name: e.target.value } })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                  />
                </div>
                
                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">소셜 미디어 링크</h3>
                  <div className="space-y-4 pl-4 border-l-2 border-gray-100">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">인스타그램 URL</label>
                      <input
                        type="url"
                        value={tempState.siteInfo.instagramUrl}
                        onChange={(e) => setTempState({ ...tempState, siteInfo: { ...tempState.siteInfo, instagramUrl: e.target.value } })}
                        placeholder="https://instagram.com/..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">유튜브 URL</label>
                      <input
                        type="url"
                        value={tempState.siteInfo.youtubeUrl}
                        onChange={(e) => setTempState({ ...tempState, siteInfo: { ...tempState.siteInfo, youtubeUrl: e.target.value } })}
                        placeholder="https://youtube.com/..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">블로그 URL</label>
                      <input
                        type="url"
                        value={tempState.siteInfo.blogUrl}
                        onChange={(e) => setTempState({ ...tempState, siteInfo: { ...tempState.siteInfo, blogUrl: e.target.value } })}
                        placeholder="https://blog.naver.com/..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="border-t pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900">하단 연락처 섹션 (Contact)</h3>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="contactSection"
                        checked={tempState.visibility.contactSection}
                        onChange={(e) => setTempState({ ...tempState, visibility: { ...tempState.visibility, contactSection: e.target.checked } })}
                        className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label htmlFor="contactSection" className="ml-2 block text-sm text-gray-900">
                        전체 표시하기
                      </label>
                    </div>
                  </div>

                  <div className="space-y-4 pl-4 border-l-2 border-gray-100">
                    {/* Email */}
                    <div className="flex items-start space-x-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">이메일 (문의하기 버튼용)</label>
                        <input
                          type="email"
                          value={tempState.siteInfo.email}
                          onChange={(e) => setTempState({ ...tempState, siteInfo: { ...tempState.siteInfo, email: e.target.value } })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div className="pt-7">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={tempState.visibility.email}
                            onChange={(e) => setTempState({ ...tempState, visibility: { ...tempState.visibility, email: e.target.checked } })}
                            className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-600">노출</span>
                        </label>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-start space-x-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">연락처</label>
                        <input
                          type="text"
                          value={tempState.siteInfo.phone}
                          onChange={(e) => setTempState({ ...tempState, siteInfo: { ...tempState.siteInfo, phone: e.target.value } })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div className="pt-7">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={tempState.visibility.phone}
                            onChange={(e) => setTempState({ ...tempState, visibility: { ...tempState.visibility, phone: e.target.checked } })}
                            className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-600">노출</span>
                        </label>
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">주소</label>
                      <input
                        type="text"
                        value={tempState.siteInfo.address}
                        onChange={(e) => setTempState({ ...tempState, siteInfo: { ...tempState.siteInfo, address: e.target.value } })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                      />
                    </div>

                    {/* Donation Account */}
                    <div className="flex items-start space-x-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">후원계좌 정보</label>
                        <input
                          type="text"
                          value={tempState.siteInfo.donationAccount}
                          onChange={(e) => setTempState({ ...tempState, siteInfo: { ...tempState.siteInfo, donationAccount: e.target.value } })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div className="pt-7">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={tempState.visibility.donationAccount}
                            onChange={(e) => setTempState({ ...tempState, visibility: { ...tempState.visibility, donationAccount: e.target.checked } })}
                            className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-600">노출</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* About Tab */}
            {activeTab === 'about' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">비전 (Vision)</label>
                  <textarea
                    rows={3}
                    value={tempState.content.about.vision}
                    onChange={(e) => setTempState({ ...tempState, content: { ...tempState.content, about: { ...tempState.content.about, vision: e.target.value } } })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">사명 (Mission)</label>
                  <textarea
                    rows={3}
                    value={tempState.content.about.mission}
                    onChange={(e) => setTempState({ ...tempState, content: { ...tempState.content, about: { ...tempState.content.about, mission: e.target.value } } })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                  />
                </div>
              </div>
            )}

            {/* Ministries Tab */}
            {activeTab === 'ministries' && (
              <div className="space-y-8">
                {tempState.content.ministries.map((ministry, index) => (
                  <div key={ministry.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-medium text-gray-900">사역 #{index + 1}</h4>
                      <button
                        onClick={() => {
                          const newMinistries = tempState.content.ministries.filter((_, i) => i !== index);
                          setTempState({ ...tempState, content: { ...tempState.content, ministries: newMinistries } });
                        }}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        삭제
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">제목</label>
                        <input
                          type="text"
                          value={ministry.title}
                          onChange={(e) => {
                            const newMinistries = [...tempState.content.ministries];
                            newMinistries[index].title = e.target.value;
                            setTempState({ ...tempState, content: { ...tempState.content, ministries: newMinistries } });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">설명</label>
                        <textarea
                          rows={2}
                          value={ministry.description}
                          onChange={(e) => {
                            const newMinistries = [...tempState.content.ministries];
                            newMinistries[index].description = e.target.value;
                            setTempState({ ...tempState, content: { ...tempState.content, ministries: newMinistries } });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">이미지 (PNG, JPG)</label>
                        <div className="mt-1 flex items-center space-x-4">
                          {ministry.image && (
                            <img src={ministry.image} alt="Preview" className="h-16 w-24 object-cover border rounded" />
                          )}
                          <label className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                            <span>이미지 변경</span>
                            <input type="file" className="sr-only" accept="image/png, image/jpeg" onChange={(e) => handleImageUpload(e, 'ministry', index)} />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newMinistries = [...tempState.content.ministries, { id: Date.now().toString(), title: '', description: '', image: '' }];
                    setTempState({ ...tempState, content: { ...tempState.content, ministries: newMinistries } });
                  }}
                  className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
                >
                  + 새 사역 추가
                </button>
              </div>
            )}

            {/* Activities Tab */}
            {activeTab === 'activities' && (
              <div className="space-y-8">
                {(tempState.content.activities || []).map((activity, index) => (
                  <div key={activity.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-medium text-gray-900">활동내역 #{index + 1}</h4>
                      <button
                        onClick={() => {
                          const newActivities = (tempState.content.activities || []).filter((_, i) => i !== index);
                          setTempState({ ...tempState, content: { ...tempState.content, activities: newActivities } });
                        }}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        삭제
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">제목</label>
                          <input
                            type="text"
                            value={activity.title}
                            onChange={(e) => {
                              const newActivities = [...(tempState.content.activities || [])];
                              newActivities[index].title = e.target.value;
                              setTempState({ ...tempState, content: { ...tempState.content, activities: newActivities } });
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">작성일</label>
                          <input
                            type="date"
                            value={activity.date}
                            onChange={(e) => {
                              const newActivities = [...(tempState.content.activities || [])];
                              newActivities[index].date = e.target.value;
                              setTempState({ ...tempState, content: { ...tempState.content, activities: newActivities } });
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">내용</label>
                        <textarea
                          rows={4}
                          value={activity.content}
                          onChange={(e) => {
                            const newActivities = [...(tempState.content.activities || [])];
                            newActivities[index].content = e.target.value;
                            setTempState({ ...tempState, content: { ...tempState.content, activities: newActivities } });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">첨부 이미지 (PNG, JPG)</label>
                        <div className="mt-1 flex items-center space-x-4">
                          {activity.image && (
                            <img src={activity.image} alt="Preview" className="h-20 w-32 object-cover border rounded" />
                          )}
                          <label className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                            <span>이미지 변경</span>
                            <input type="file" className="sr-only" accept="image/png, image/jpeg" onChange={(e) => handleImageUpload(e, 'activity', index)} />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newActivities = [
                      { id: Date.now().toString(), title: '', content: '', image: '', date: new Date().toISOString().split('T')[0], author: '관리자' },
                      ...(tempState.content.activities || [])
                    ];
                    setTempState({ ...tempState, content: { ...tempState.content, activities: newActivities } });
                  }}
                  className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
                >
                  + 새 활동내역 작성
                </button>
              </div>
            )}

            {/* History & Org Tab */}
            {activeTab === 'history' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">연혁 관리</h3>
                  <div className="space-y-4">
                    {tempState.content.history.map((item, index) => (
                      <div key={item.id} className="flex items-center space-x-4">
                        <input
                          type="text"
                          placeholder="연도 (예: 2024)"
                          value={item.year}
                          onChange={(e) => {
                            const newHistory = [...tempState.content.history];
                            newHistory[index].year = e.target.value;
                            setTempState({ ...tempState, content: { ...tempState.content, history: newHistory } });
                          }}
                          className="w-32 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                        <input
                          type="text"
                          placeholder="내용"
                          value={item.event}
                          onChange={(e) => {
                            const newHistory = [...tempState.content.history];
                            newHistory[index].event = e.target.value;
                            setTempState({ ...tempState, content: { ...tempState.content, history: newHistory } });
                          }}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                        <button
                          onClick={() => {
                            const newHistory = tempState.content.history.filter((_, i) => i !== index);
                            setTempState({ ...tempState, content: { ...tempState.content, history: newHistory } });
                          }}
                          className="text-red-600 hover:text-red-800"
                        >
                          삭제
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => {
                        const newHistory = [...tempState.content.history, { id: Date.now().toString(), year: '', event: '' }];
                        setTempState({ ...tempState, content: { ...tempState.content, history: newHistory } });
                      }}
                      className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
                    >
                      + 연혁 추가
                    </button>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">조직도 관리</h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">조직도 이미지 (PNG, JPG)</label>
                    <div className="mt-1 flex items-center space-x-4">
                      {tempState.content.organization && (
                        <img src={tempState.content.organization} alt="Org Chart Preview" className="h-32 w-auto object-contain border rounded" />
                      )}
                      <label className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                        <span>이미지 업로드</span>
                        <input type="file" className="sr-only" accept="image/png, image/jpeg" onChange={(e) => handleImageUpload(e, 'organization')} />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Partners Tab */}
            {activeTab === 'partners' && (
              <div className="space-y-8">
                {tempState.content.partners.map((partner, index) => (
                  <div key={partner.id} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-medium text-gray-900">파트너 #{index + 1}</h4>
                      <button
                        onClick={() => {
                          const newPartners = tempState.content.partners.filter((_, i) => i !== index);
                          setTempState({ ...tempState, content: { ...tempState.content, partners: newPartners } });
                        }}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        삭제
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">분류 (예: 협력교회, 후원기업, 총회)</label>
                          <input
                            type="text"
                            value={partner.category}
                            onChange={(e) => {
                              const newPartners = [...tempState.content.partners];
                              newPartners[index].category = e.target.value;
                              setTempState({ ...tempState, content: { ...tempState.content, partners: newPartners } });
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
                          <input
                            type="text"
                            value={partner.name}
                            onChange={(e) => {
                              const newPartners = [...tempState.content.partners];
                              newPartners[index].name = e.target.value;
                              setTempState({ ...tempState, content: { ...tempState.content, partners: newPartners } });
                            }}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">사이트 링크 (URL)</label>
                        <input
                          type="url"
                          value={partner.url || ''}
                          onChange={(e) => {
                            const newPartners = [...tempState.content.partners];
                            newPartners[index].url = e.target.value;
                            setTempState({ ...tempState, content: { ...tempState.content, partners: newPartners } });
                          }}
                          placeholder="https://example.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">설명</label>
                        <textarea
                          rows={2}
                          value={partner.description}
                          onChange={(e) => {
                            const newPartners = [...tempState.content.partners];
                            newPartners[index].description = e.target.value;
                            setTempState({ ...tempState, content: { ...tempState.content, partners: newPartners } });
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">로고/이미지 (PNG, JPG)</label>
                        <div className="mt-1 flex items-center space-x-4">
                          {partner.image && (
                            <img src={partner.image} alt="Preview" className="h-16 w-16 object-cover border rounded" />
                          )}
                          <label className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">
                            <span>이미지 변경</span>
                            <input type="file" className="sr-only" accept="image/png, image/jpeg" onChange={(e) => handleImageUpload(e, 'partner', index)} />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newPartners = [...tempState.content.partners, { id: Date.now().toString(), category: '', name: '', description: '', image: '' }];
                    setTempState({ ...tempState, content: { ...tempState.content, partners: newPartners } });
                  }}
                  className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-800 transition-colors"
                >
                  + 새 파트너 추가
                </button>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}
