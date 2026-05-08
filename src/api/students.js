import {
  mapStudentDto,
  mapEducationRows,
  mapAchievementRows,
  mapExperienceRows,
  mapSkillRows,
  mapOccupationRows,
  mapSphereRows,
  mapSocialRows,
  mapSubjectRows,
  mapActivitiesForStudentUi,
  activitiesToFeedPosts,
  mapVacancyOpenRows,
} from './mappers.js';
import { listMyApplications } from './applications.js';
import { listMyEnrollments } from './enrollments.js';

export async function loadStudentBundle(request, studentId, sessionEmail) {
  const warnings = [];
  const fetchRequired = async (endpoint, key) => {
    try {
      return await request(endpoint);
    } catch (err) {
      throw new Error(`${key}: ${err?.message || 'request failed'}`);
    }
  };
  const fetchOptional = async (endpoint, key, fallback = []) => {
    try {
      if (typeof endpoint === 'function') return await endpoint();
      return await request(endpoint);
    } catch (err) {
      warnings.push(`${key}: ${err?.message || 'request failed'}`);
      return fallback;
    }
  };

  const student = await fetchRequired(`/students/${studentId}`, 'student');
  const educations = await fetchOptional(`/students/educations/${studentId}`, 'educations');
  const achievements = await fetchOptional(`/students/achievements/${studentId}`, 'achievements');
  const experiences = await fetchOptional(`/students/experiences/${studentId}`, 'experiences');
  const skills = await fetchOptional(`/students/skills/${studentId}`, 'skills');
  const interests = await fetchOptional(`/students/occupation-of-interests/${studentId}`, 'interests');
  const spheres = await fetchOptional(`/students/sphere-of-interests/${studentId}`, 'spheres');
  const socials = await fetchOptional(`/students/social-profiles/${studentId}`, 'socials');
  const activities = await fetchOptional(`/companies/activities`, 'activities');
  const vacancies = await fetchOptional(`/companies/vacancies/open`, 'vacancies');
  const subjects = await fetchOptional(`/students/subjects/${studentId}`, 'subjects');
  const applications = await fetchOptional(() => listMyApplications(request, studentId), 'applications');
  const enrollments = await fetchOptional(() => listMyEnrollments(request, studentId), 'enrollments');

  return {
    student: mapStudentDto(student, sessionEmail),
    educations: mapEducationRows(educations),
    achievements: mapAchievementRows(achievements),
    experiences: mapExperienceRows(experiences),
    skills: mapSkillRows(skills),
    interests: mapOccupationRows(interests),
    spheres: mapSphereRows(spheres),
    socials: mapSocialRows(socials),
    activitiesUi: mapActivitiesForStudentUi(activities),
    feedPosts: activitiesToFeedPosts(activities),
    vacancies: mapVacancyOpenRows(vacancies),
    subjects: mapSubjectRows(subjects),
    applications: Array.isArray(applications) ? applications : [],
    enrollments: Array.isArray(enrollments) ? enrollments : [],
    loadWarning: warnings.length > 0 ? `Часть данных не загружена (${warnings.join('; ')})` : null,
  };
}
