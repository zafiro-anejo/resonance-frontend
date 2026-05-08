import React from 'react';
import { AuthProvider } from './auth/AuthContext.jsx';
import { NotificationProvider } from './components/notifications/NotificationProvider.jsx';
import { AuthenticatedShell } from './components/shell/AuthenticatedShell.jsx';

export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <AuthenticatedShell />
      </NotificationProvider>
    </AuthProvider>
  );
}
