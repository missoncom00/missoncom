import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Ministry {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface HistoryItem {
  id: string;
  year: string;
  event: string;
}

export interface Partner {
  id: string;
  category: string;
  name: string;
  description: string;
  image: string;
  url?: string;
}

export interface Activity {
  id: string;
  title: string;
  content: string;
  image: string;
  date: string;
  author: string;
}

interface AppState {
  theme: {
    primaryColor: string;
    font: string;
  };
  siteInfo: {
    name: string;
    logo: string;
    address: string;
    phone: string;
    email: string;
    donationAccount: string;
    instagramUrl: string;
    youtubeUrl: string;
    blogUrl: string;
  };
  visibility: {
    contactSection: boolean;
    email: boolean;
    phone: boolean;
    donationAccount: boolean;
  };
  content: {
    about: {
      vision: string;
      mission: string;
    };
    ministries: Ministry[];
    history: HistoryItem[];
    organization: string; // image url or text
    partners: Partner[];
    activities: Activity[];
  };
}

interface AppContextType {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  isAdmin: boolean;
  setIsAdmin: React.Dispatch<React.SetStateAction<boolean>>;
}

const defaultState: AppState = {
  theme: {
    primaryColor: '#2E7D32',
    font: 'font-sans',
  },
  siteInfo: {
    name: '미션컴 (MissionCom)',
    logo: '',
    address: '서울특별시 강남구 테헤란로 123 미션빌딩 4층',
    phone: '02-1234-5678',
    email: 'contact@missioncom.org',
    donationAccount: '국민은행 123456-78-901234 미션컴',
    instagramUrl: 'https://instagram.com',
    youtubeUrl: 'https://youtube.com',
    blogUrl: 'https://blog.naver.com',
  },
  visibility: {
    contactSection: true,
    email: true,
    phone: true,
    donationAccount: true,
  },
  content: {
    about: {
      vision: '세상을 변화시키는 그리스도의 사랑',
      mission: '청년들과 함께 열방을 향해 나아가는 선교 공동체',
    },
    ministries: [
      {
        id: '1',
        title: '국내 캠퍼스 사역',
        description: '대학 캠퍼스에서 복음을 전하고 제자를 양육합니다.',
        image: 'https://picsum.photos/seed/campus/800/600',
      },
      {
        id: '2',
        title: '해외 단기 선교',
        description: '방학 기간을 활용하여 열방으로 나아가 복음을 전합니다.',
        image: 'https://picsum.photos/seed/mission/800/600',
      },
    ],
    history: [
      { id: '1', year: '2020', event: '미션컴 창립' },
      { id: '2', year: '2021', event: '제1회 청년 선교 컨퍼런스 개최' },
      { id: '3', year: '2023', event: '해외 5개국 지부 설립' },
    ],
    organization: 'https://picsum.photos/seed/org/800/400',
    partners: [
      {
        id: '1',
        category: '협력 교회',
        name: '은혜교회',
        description: '청년 사역을 함께하는 든든한 동역자',
        image: 'https://picsum.photos/seed/church/400/300',
        url: 'http://gracechurch.example.com',
      },
      {
        id: '2',
        category: '후원 기업',
        name: '(주)믿음기업',
        description: '선교를 위해 물심양면으로 지원하는 기업',
        image: 'https://picsum.photos/seed/company/400/300',
        url: 'http://faithcorp.example.com',
      },
    ],
    activities: [
      {
        id: '1',
        title: '2024년 봄 수련회 후기',
        content: '올해 봄 수련회는 정말 은혜로운 시간이었습니다. 많은 청년들이 참석하여...',
        image: 'https://picsum.photos/seed/retreat/800/600',
        date: '2024-03-20',
        author: '관리자'
      },
      {
        id: '2',
        title: '캠퍼스 전도 모임 안내',
        content: '새학기를 맞아 캠퍼스 전도 모임을 시작합니다. 함께 기도하며 나아갑시다.',
        image: '',
        date: '2024-03-15',
        author: '관리자'
      }
    ]
  },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const savedState = localStorage.getItem('missioncom_state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        return {
          ...defaultState,
          ...parsedState,
          theme: { ...defaultState.theme, ...(parsedState.theme || {}) },
          siteInfo: { ...defaultState.siteInfo, ...(parsedState.siteInfo || {}) },
          visibility: { ...defaultState.visibility, ...(parsedState.visibility || {}) },
          content: {
            ...defaultState.content,
            ...(parsedState.content || {}),
            activities: parsedState.content?.activities || defaultState.content.activities,
          }
        };
      } catch (e) {
        return defaultState;
      }
    }
    return defaultState;
  });
  
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('missioncom_isAdmin') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('missioncom_state', JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    localStorage.setItem('missioncom_isAdmin', String(isAdmin));
  }, [isAdmin]);

  return (
    <AppContext.Provider value={{ state, setState, isAdmin, setIsAdmin }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
