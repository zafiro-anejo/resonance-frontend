import React from 'react';

export function StudentSidebar({ activeTab, setActiveTab }) {
  const items = [
    { id: 'feed', label: 'Активности' },
    { id: 'profile', label: 'Профиль' },
    { id: 'education', label: 'Образование' },
    { id: 'achievements', label: 'Достижения' },
    { id: 'experience', label: 'Опыт работы' },
    { id: 'skills', label: 'Навыки' },
    { id: 'interests', label: 'Интересы' },
    { id: 'socials', label: 'Соцсети' },
    { id: 'subjects', label: 'Предметы' },
    { id: 'activities', label: 'Каталог' },
    { id: 'vacancies', label: 'Вакансии' },
  ];
  return (
    <div className="sidebar-nav">
      {items.map((item) => (
        <div
          key={item.id}
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => setActiveTab(item.id)}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
}

