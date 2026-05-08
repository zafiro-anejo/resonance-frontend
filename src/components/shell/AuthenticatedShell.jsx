import React from 'react';
import { useAuth } from '../../auth/AuthContext.jsx';
import { AuthForms } from '../AuthForms.jsx';
import { StudentModule } from '../../modules/student/StudentModule.jsx';
import { CompanyModule } from '../../modules/company/CompanyModule.jsx';

export function AuthenticatedShell() {
  const { session, loading, logout } = useAuth();
  if (loading) {
    return (
      <div className="app p-2">
        Загрузка…
      </div>
    );
  }
  if (!session) {
    return (
      <div className="app">
        <AuthForms />
      </div>
    );
  }
  const isStudent = session.userType === 'STUDENT';
  return (
    <div className="app">
      <div className="header">
        <div className="logo">Resonance</div>
        <div className="role-switch items-center">
          <span className="text-muted text-sm">{session.email}</span>
          <span className="badge cursor-default">
            {session.userType}
          </span>
          <button type="button" className="secondary" onClick={() => logout()}>
            Выход
          </button>
        </div>
      </div>
      {isStudent ? <StudentModule /> : <CompanyModule />}
    </div>
  );
}

