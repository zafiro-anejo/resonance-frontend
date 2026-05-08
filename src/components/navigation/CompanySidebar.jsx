import React from 'react';

export function CompanySidebar({ activeTab, setActiveTab }) {
  const items = [
    { id: 'feed', label: 'Лента' },
    { id: 'profile', label: 'Профиль' },
    { id: 'activities', label: 'Активности' },
    { id: 'vacancies', label: 'Вакансии' },
    { id: 'createActivity', label: 'Новая активность' },
    { id: 'candidates', label: 'Кандидаты' },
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

