import React, { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../auth/AuthContext.jsx';
import { useNotification } from '../../components/notifications/NotificationProvider.jsx';
import { StudentSidebar } from '../../components/navigation/StudentSidebar.jsx';
import { loadStudentBundle } from '../../api/students.js';
import { parseApiErrorMessage } from '../../api/parseError.js';
import { applyToVacancy, withdrawApplication } from '../../api/applications.js';
import { enrollToActivity, cancelEnrollment } from '../../api/enrollments.js';
import {
  educationLevelLabel,
  mapAchievementRows,
  mapEducationRows,
  mapExperienceRows,
  mapOccupationRows,
  mapSkillRows,
  mapSocialRows,
  mapSphereRows,
  mapStudentDto,
  mapSubjectRows,
} from '../../api/mappers.js';

function emptyStudent(email) {
  return {
    id: null,
    firstName: '',
    lastName: '',
    middleName: '',
    gender: 'MALE',
    birthDate: '2000-01-01',
    email: email || '',
    citizenship: '',
    professionGrade: 'JUNIOR',
  };
}

export function StudentModule() {
  const { addNotification } = useNotification();
  const { request, session, updateSession } = useAuth();
  const studentId = session?.userId;
  const userEntityId = session?.userEntityId;

  const [activeTab, setActiveTab] = useState('feed');
  const [student, setStudent] = useState(() => emptyStudent(session?.email));
  const [editMode, setEditMode] = useState(false);
  const [studentForm, setStudentForm] = useState(() => emptyStudent(session?.email));

  const [educations, setEducations] = useState([]);
  const [newEdu, setNewEdu] = useState({ institutionName: '', level: 'BACHELOR', speciality: '', isFinished: true });
  const [achievements, setAchievements] = useState([]);
  const [newAchievement, setNewAchievement] = useState({
    achievementType: 'ARTICLE',
    title: '',
    description: '',
    results: '',
    date: new Date().toISOString().slice(0, 10),
    confirmation: false,
  });
  const [showAchForm, setShowAchForm] = useState(false);

  const [experiences, setExperiences] = useState([]);
  const [newExp, setNewExp] = useState({ company: '', startDate: '', endDate: '', position: '' });
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({ name: '', category: '' });
  const [interests, setInterests] = useState([]);
  const [newInterest, setNewInterest] = useState('');
  const [spheres, setSpheres] = useState([]);
  const [newSphere, setNewSphere] = useState('');
  const [socials, setSocials] = useState([]);
  const [newSocial, setNewSocial] = useState({ platform: '', link: '' });
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState('');

  const [allActivities, setAllActivities] = useState([]);
  const [activitiesFilter, setActivitiesFilter] = useState({ skill: '', sphere: '', profession: '', company: '', level: '', format: '' });
  const [filteredActivities, setFilteredActivities] = useState([]);
  const [posts, setPosts] = useState([]);
  const [vacancies, setVacancies] = useState([]);
  const [applications, setApplications] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [dataLoaded, setDataLoaded] = useState(false);

  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailForm, setEmailForm] = useState({ email: '', password: '' });

  const reloadStudentData = useCallback(async () => {
    if (!studentId) return;
    const bundle = await loadStudentBundle(request, studentId, session?.email);
    if (bundle.student) {
      setStudent(bundle.student);
      setStudentForm(bundle.student);
    } else {
      const blank = emptyStudent(session?.email);
      setStudent(blank);
      setStudentForm(blank);
    }
    setEducations(bundle.educations);
    setAchievements(bundle.achievements);
    setExperiences(bundle.experiences);
    setSkills(bundle.skills);
    setInterests(bundle.interests);
    setSpheres(bundle.spheres);
    setSocials(bundle.socials);
    setAllActivities(bundle.activitiesUi);
    setFilteredActivities(bundle.activitiesUi);
    setPosts(bundle.feedPosts);
    setVacancies(bundle.vacancies);
    setSubjects(bundle.subjects);
    setApplications(bundle.applications || []);
    setEnrollments(bundle.enrollments || []);
    if (bundle.loadWarning) addNotification(bundle.loadWarning);
    setDataLoaded(true);
  }, [studentId, request, session?.email, addNotification]);

  useEffect(() => {
    if (!studentId) return undefined;
    let cancelled = false;
    (async () => {
      try {
        const bundle = await loadStudentBundle(request, studentId, session?.email);
        if (cancelled) return;
        if (bundle.student) {
          setStudent(bundle.student);
          setStudentForm(bundle.student);
        } else {
          const blank = emptyStudent(session?.email);
          setStudent(blank);
          setStudentForm(blank);
        }
        setEducations(bundle.educations);
        setAchievements(bundle.achievements);
        setExperiences(bundle.experiences);
        setSkills(bundle.skills);
        setInterests(bundle.interests);
        setSpheres(bundle.spheres);
        setSocials(bundle.socials);
        setAllActivities(bundle.activitiesUi);
        setFilteredActivities(bundle.activitiesUi);
        setPosts(bundle.feedPosts);
        setVacancies(bundle.vacancies);
        setSubjects(bundle.subjects);
        setApplications(bundle.applications || []);
        setEnrollments(bundle.enrollments || []);
        if (bundle.loadWarning) addNotification(bundle.loadWarning);
        setDataLoaded(true);
      } catch (err) {
        if (!cancelled) addNotification(parseApiErrorMessage(err.message) || 'Ошибка загрузки данных');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [studentId, request, session?.email, addNotification]);

  useEffect(() => {
    const filtered = allActivities.filter((a) => {
      if (activitiesFilter.skill && !(a.tags || []).some((t) => t.toLowerCase().includes(activitiesFilter.skill.toLowerCase()))) return false;
      if (activitiesFilter.sphere && !(a.sphere || '').toLowerCase().includes(activitiesFilter.sphere.toLowerCase())) return false;
      if (activitiesFilter.profession && !(a.profession || '').toLowerCase().includes(activitiesFilter.profession.toLowerCase())) return false;
      if (activitiesFilter.company && !(a.company || '').toLowerCase().includes(activitiesFilter.company.toLowerCase())) return false;
      if (activitiesFilter.level && a.level && a.level !== activitiesFilter.level) return false;
      if (activitiesFilter.format && a.format !== activitiesFilter.format) return false;
      return true;
    });
    setFilteredActivities(filtered);
  }, [activitiesFilter, allActivities]);

  const reloadMyActions = async () => {
    await reloadStudentData();
  };

  const handleApplyVacancy = async (vacancyId) => {
    if (!studentId || !vacancyId) return;
    try {
      await applyToVacancy(request, vacancyId, {});
      await reloadMyActions();
      addNotification('Отклик отправлен');
    } catch (e) {
      addNotification(parseApiErrorMessage(e.message) || 'Ошибка');
    }
  };

  const handleWithdrawApplication = async (applicationId) => {
    if (!studentId || !applicationId) return;
    try {
      await withdrawApplication(request, studentId, applicationId);
      await reloadMyActions();
      addNotification('Отклик отозван');
    } catch (e) {
      addNotification(parseApiErrorMessage(e.message) || 'Ошибка');
    }
  };

  const handleEnrollActivity = async (activityId) => {
    if (!studentId || !activityId) return;
    try {
      await enrollToActivity(request, activityId, {});
      await reloadMyActions();
      addNotification('Заявка на участие отправлена');
    } catch (e) {
      addNotification(parseApiErrorMessage(e.message) || 'Ошибка');
    }
  };

  const handleCancelEnrollment = async (enrollmentId) => {
    if (!studentId || !enrollmentId) return;
    try {
      await cancelEnrollment(request, studentId, enrollmentId);
      await reloadMyActions();
      addNotification('Запись отменена');
    } catch (e) {
      addNotification(parseApiErrorMessage(e.message) || 'Ошибка');
    }
  };


  return (
    <div className="layout">
      <div className="sidebar">
        <StudentSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      <div className="container">
        {!dataLoaded && <p className="text-muted">Загрузка…</p>}
        {dataLoaded && <p className="text-muted">Модуль студента переносится из `App.jsx`…</p>}
      </div>
    </div>
  );
}

