import React, { useState } from 'react';
import { useAuth } from '../auth/AuthContext.jsx';

const box = {
  maxWidth: 420,
  margin: '4rem auto',
  padding: '2rem',
  border: '1px solid #e2e8f0',
  borderRadius: 24,
  background: '#fff',
};

export function AuthForms() {
  const { login, registerThenLogin } = useAuth();
  const [mode, setMode] = useState('login');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [userType, setUserType] = useState('STUDENT');

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [gender, setGender] = useState('MALE');
  const [birthDate, setBirthDate] = useState('2000-01-01');
  const [citizenship, setCitizenship] = useState('РФ');
  const [professionGrade, setProfessionGrade] = useState('JUNIOR');

  const [companyName, setCompanyName] = useState('');
  const [companyDescription, setCompanyDescription] = useState('');
  const [industry, setIndustry] = useState('');
  const [websiteLink, setWebsiteLink] = useState('https://example.com');
  const [careerPageLink, setCareerPageLink] = useState('');

  const onLogin = async (e) => {
    e.preventDefault();
    setError('');
    setPending(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message || 'Ошибка входа');
    } finally {
      setPending(false);
    }
  };

  const onRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }
    setPending(true);
    try {
      const body = {
        email,
        password,
        confirmPassword,
        userType,
        studentData:
          userType === 'STUDENT'
            ? {
                firstName,
                lastName,
                middleName: middleName || null,
                gender,
                birthDate,
                citizenship,
                professionGrade,
              }
            : null,
        companyData:
          userType === 'COMPANY'
            ? {
                companyName,
                companyDescription,
                industry,
                websiteLink,
                careerPageLink: careerPageLink || null,
              }
            : null,
      };
      await registerThenLogin(body);
    } catch (err) {
      setError(err.message || 'Ошибка регистрации');
    } finally {
      setPending(false);
    }
  };

  return (
    <div style={box}>
      <h2 style={{ marginBottom: '1rem' }}>Resonance</h2>
      <div className="role-switch" style={{ display: 'flex', gap: 8, marginBottom: '1.25rem' }}>
        <button type="button" className={`role-btn ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>
          Вход
        </button>
        <button
          type="button"
          className={`role-btn ${mode === 'register' ? 'active' : ''}`}
          onClick={() => setMode('register')}
        >
          Регистрация
        </button>
      </div>
      {error && (
        <p style={{ color: '#dc2626', marginBottom: '0.75rem', fontSize: '0.9rem' }}>{error}</p>
      )}
      {mode === 'login' ? (
        <form onSubmit={onLogin}>
          <div style={{ marginBottom: '0.75rem' }}>
            <label>Email</label>
            <input value={email} onChange={(ev) => setEmail(ev.target.value)} type="email" required />
          </div>
          <div style={{ marginBottom: '0.75rem' }}>
            <label>Пароль</label>
            <input value={password} onChange={(ev) => setPassword(ev.target.value)} type="password" required />
          </div>
          <button type="submit" disabled={pending}>
            {pending ? '…' : 'Войти'}
          </button>
        </form>
      ) : (
        <form onSubmit={onRegister}>
          <div style={{ marginBottom: '0.75rem' }}>
            <label>Тип</label>
            <select value={userType} onChange={(ev) => setUserType(ev.target.value)}>
              <option value="STUDENT">Студент</option>
              <option value="COMPANY">Компания</option>
            </select>
          </div>
          <div style={{ marginBottom: '0.75rem' }}>
            <label>Email</label>
            <input value={email} onChange={(ev) => setEmail(ev.target.value)} type="email" required />
          </div>
          <div style={{ marginBottom: '0.75rem' }}>
            <label>Пароль (мин. 8 символов)</label>
            <input value={password} onChange={(ev) => setPassword(ev.target.value)} type="password" required minLength={8} />
          </div>
          <div style={{ marginBottom: '0.75rem' }}>
            <label>Подтверждение пароля</label>
            <input
              value={confirmPassword}
              onChange={(ev) => setConfirmPassword(ev.target.value)}
              type="password"
              required
            />
          </div>
          {userType === 'STUDENT' ? (
            <>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Имя</label>
                <input value={firstName} onChange={(ev) => setFirstName(ev.target.value)} required />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Фамилия</label>
                <input value={lastName} onChange={(ev) => setLastName(ev.target.value)} required />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Отчество</label>
                <input value={middleName} onChange={(ev) => setMiddleName(ev.target.value)} />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Пол</label>
                <select value={gender} onChange={(ev) => setGender(ev.target.value)}>
                  <option value="MALE">Мужской</option>
                  <option value="FEMALE">Женский</option>
                </select>
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Дата рождения</label>
                <input value={birthDate} onChange={(ev) => setBirthDate(ev.target.value)} type="date" required />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Гражданство</label>
                <input value={citizenship} onChange={(ev) => setCitizenship(ev.target.value)} required />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Грейд</label>
                <select value={professionGrade} onChange={(ev) => setProfessionGrade(ev.target.value)}>
                  <option value="INTERN">INTERN</option>
                  <option value="JUNIOR">JUNIOR</option>
                  <option value="MIDDLE">MIDDLE</option>
                  <option value="SENIOR">SENIOR</option>
                  <option value="TEAMLEAD">TEAMLEAD</option>
                </select>
              </div>
            </>
          ) : (
            <>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Название компании</label>
                <input value={companyName} onChange={(ev) => setCompanyName(ev.target.value)} required />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Описание</label>
                <textarea value={companyDescription} onChange={(ev) => setCompanyDescription(ev.target.value)} required rows={3} />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Отрасль</label>
                <input value={industry} onChange={(ev) => setIndustry(ev.target.value)} required />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Сайт</label>
                <input value={websiteLink} onChange={(ev) => setWebsiteLink(ev.target.value)} required />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <label>Карьерная страница (необязательно)</label>
                <input value={careerPageLink} onChange={(ev) => setCareerPageLink(ev.target.value)} />
              </div>
            </>
          )}
          <button type="submit" disabled={pending}>
            {pending ? '…' : 'Зарегистрироваться'}
          </button>
        </form>
      )}
    </div>
  );
}
