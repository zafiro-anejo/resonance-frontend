import React, { useEffect, useState } from 'react';
import { useAuth } from '../../auth/AuthContext.jsx';
import { useNotification } from '../../components/notifications/NotificationProvider.jsx';
import { CompanySidebar } from '../../components/navigation/CompanySidebar.jsx';
import { loadCompanyBundle } from '../../api/companies.js';
import { parseApiErrorMessage } from '../../api/parseError.js';

function emptyCompany() {
  return { id: null, name: '', description: '', industry: '', website: '', careerPage: '', socials: [] };
}

export function CompanyModule() {
  const { addNotification } = useNotification();
  const { request, session } = useAuth();
  const companyId = session?.userId;

  const [activeTab, setActiveTab] = useState('feed');
  const [companyDataLoaded, setCompanyDataLoaded] = useState(false);
  const [company, setCompany] = useState(() => emptyCompany());
  const [companyForm, setCompanyForm] = useState(() => emptyCompany());
  const [posts, setPosts] = useState([]);
  const [activitiesRaw, setActivitiesRaw] = useState([]);
  const [vacancies, setVacancies] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [reserveEntries, setReserveEntries] = useState([]);

  useEffect(() => {
    if (!companyId) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const bundle = await loadCompanyBundle(request, companyId);
        if (cancelled) return;
        setCompany(bundle.company || emptyCompany());
        setCompanyForm(bundle.companyForm || emptyCompany());
        setCandidates(bundle.candidates);
        setActivitiesRaw(bundle.activitiesRaw);
        setPosts(bundle.feedPosts);
        setVacancies(bundle.vacancies);
        setReserveEntries(bundle.reserveEntries || []);
        setCompanyDataLoaded(true);
      } catch (err) {
        if (!cancelled) addNotification(parseApiErrorMessage(err.message) || 'Ошибка загрузки компании');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [companyId, request, addNotification]);

  return (
    <div className="layout">
      <div className="sidebar">
        <CompanySidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      <div className="container">
        {!companyDataLoaded && <p className="text-muted">Загрузка…</p>}
        {companyDataLoaded && <p className="text-muted">Модуль компании переносится из `App.jsx`…</p>}
      </div>
    </div>
  );
}

