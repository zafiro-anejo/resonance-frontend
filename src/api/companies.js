import {
  mapCompanyDto,
  mapCompanySocialRows,
  mapStudentCandidateRows,
  activitiesToFeedPosts,
  mapSkillRows,
  mapOccupationRows,
} from './mappers.js';
import { listReserve } from './reserve.js';

export async function loadCompanyBundle(request, companyId) {
  const [co, studs, acts] = await Promise.all([
    request(`/companies/${companyId}`),
    request(`/students`),
    request(`/companies/activities/${companyId}`),
  ]);

  const enrichCandidates = async (baseStudents) => {
    if (!Array.isArray(baseStudents)) return [];
    const perStudent = baseStudents.map(async (st) => {
      const id = st?.id;
      if (!id) return { ...st, skills: [], interests: [] };
      const [skillsRes, interestsRes] = await Promise.allSettled([
        request(`/students/skills/${id}`),
        request(`/students/occupation-of-interests/${id}`),
      ]);
      const skills = skillsRes.status === 'fulfilled' ? mapSkillRows(skillsRes.value).map((s) => s.name).filter(Boolean) : [];
      const interests = interestsRes.status === 'fulfilled' ? mapOccupationRows(interestsRes.value).map((i) => i.occupationName).filter(Boolean) : [];
      return { ...st, skills, interests };
    });
    const results = await Promise.all(perStudent);
    return results;
  };

  let socialRows = [];
  try {
    const socials = await request(`/companies/social-profiles/${companyId}`);
    socialRows = mapCompanySocialRows(socials);
  } catch {
    socialRows = [];
  }

  const vac = await request(`/companies/vacancies/${companyId}`);
  let reserveEntries = [];
  try {
    reserveEntries = await listReserve(request, companyId);
  } catch {
    reserveEntries = [];
  }

  const company = mapCompanyDto(co);
  if (company) company.socials = socialRows;

  const enrichedStuds = await enrichCandidates(studs);

  return {
    company,
    companyForm: company ? { ...company, socials: [...socialRows] } : null,
    candidates: mapStudentCandidateRows(enrichedStuds),
    reserveEntries: Array.isArray(reserveEntries) ? reserveEntries : [],
    activitiesRaw: Array.isArray(acts) ? acts : [],
    feedPosts: activitiesToFeedPosts(Array.isArray(acts) ? acts : []),
    vacancies: Array.isArray(vac) ? vac : [],
  };
}
