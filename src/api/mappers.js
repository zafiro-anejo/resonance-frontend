function normalizeDate(value) {
  if (!value) return '';
  if (typeof value === 'string') return value.slice(0, 10);
  const asDate = new Date(value);
  if (Number.isNaN(asDate.getTime())) return '';
  return asDate.toISOString().slice(0, 10);
}

export function mapStudentDto(s, sessionEmail) {
  if (!s) return null;
  return {
    id: s.id,
    firstName: s.firstName ?? '',
    lastName: s.lastName ?? '',
    middleName: s.middleName ?? '',
    gender: s.gender ?? 'MALE',
    birthDate: normalizeDate(s.birthDate) || '2000-01-01',
    email: sessionEmail ?? '',
    citizenship: s.citizenship ?? '',
    professionGrade: s.professionGrade ?? 'JUNIOR',
  };
}

export function mapEducationRows(edu) {
  if (!Array.isArray(edu)) return [];
  return edu.map((e) => ({
    id: e.id,
    institutionName: e.institutionName ?? '',
    level: e.educationLevel ?? e.level ?? 'BACHELOR',
    speciality: e.speciality ?? '',
    isFinished: e.isFinished ?? true,
  }));
}

export function mapAchievementRows(ach) {
  if (!Array.isArray(ach)) return [];
  return ach.map((a) => ({
    id: a.id,
    type: a.achievementType ?? a.type ?? 'ARTICLE',
    title: a.title ?? '',
    description: a.description ?? '',
    results: a.results ?? '',
    date: normalizeDate(a.date),
    confirmation: !!a.confirmation,
  }));
}

export function mapExperienceRows(exp) {
  if (!Array.isArray(exp)) return [];
  return exp.map((e) => ({
    id: e.id,
    company: e.companyName ?? e.company ?? '',
    startDate: normalizeDate(e.startDate),
    endDate: normalizeDate(e.endDate) || null,
    position: e.position ?? '',
  }));
}

export function mapSkillRows(sk) {
  if (!Array.isArray(sk)) return [];
  return sk.map((x) => ({
    id: x.id,
    name: x.skillName ?? x.name ?? '',
    category: x.skillCategory ?? x.category ?? '',
  }));
}

export function mapOccupationRows(occ) {
  if (!Array.isArray(occ)) return [];
  return occ.map((o) => ({ id: o.id, occupationName: o.occupationName ?? o.name ?? '' }));
}

export function mapSphereRows(sph) {
  if (!Array.isArray(sph)) return [];
  return sph.map((x) => ({ id: x.id, sphereName: x.sphereName ?? x.name ?? '' }));
}

export function mapSocialRows(soc) {
  if (!Array.isArray(soc)) return [];
  return soc.map((x) => ({ id: x.id, platform: x.platformName ?? x.platform ?? '', link: x.platformLink ?? x.link ?? '' }));
}

export function mapSubjectRows(subj) {
  if (!Array.isArray(subj)) return [];
  return subj.map((x) => ({ id: x.id, subjectName: x.subjectName ?? x.name ?? '' }));
}

/** Activity list for student filters / catalog */
export function mapActivitiesForStudentUi(acts) {
  if (!Array.isArray(acts)) return [];
  return acts.map((a) => ({
    id: a.id,
    raw: a,
    title: a.title,
    company: a.companies?.[0]?.companyName ?? 'Компания',
    description: a.description,
    format: (a.format || 'online').toLowerCase(),
    sphere: a.spheres ?? '',
    activityType: a.activityType,
    date: a.date,
    tags: [],
  }));
}

export function activitiesToFeedPosts(acts) {
  if (!Array.isArray(acts)) return [];
  return acts.map((a) => ({
    id: `act-${a.id}`,
    companyId: a.companies?.[0]?.id ?? a.id,
    companyName: a.companies?.[0]?.companyName ?? 'Компания',
    companyAvatar: (a.companies?.[0]?.companyName ?? 'K').slice(0, 1),
    content: `${a.title}: ${a.description}`,
    createdAt: a.createdAt ?? new Date().toISOString(),
    meta: `${a.activityType ?? ''} · ${a.format ?? ''} · ${a.date ?? ''}`,
  }));
}

export function mapVacancyOpenRows(vac) {
  if (!Array.isArray(vac)) return [];
  return vac.map((v) => ({
    id: v.id,
    title: v.title,
    description: v.description,
    requirements: v.requirements,
    experience: v.experience,
    isOpen: v.isOpen,
    skills: [],
  }));
}

export function mapCompanyDto(co) {
  if (!co) return null;
  return {
    id: co.id,
    name: co.companyName,
    description: co.companyDescription,
    industry: co.industry,
    website: co.websiteLink,
    careerPage: co.careerPageLink ?? '',
    socials: [],
  };
}

export function mapCompanySocialRows(socials) {
  if (!Array.isArray(socials)) return [];
  return socials.map((x) => ({ id: x.id, platform: x.platformName, link: x.platformLink }));
}

export function mapStudentCandidateRows(studs) {
  if (!Array.isArray(studs)) return [];
  return studs.map((st) => ({
    id: st.id,
    firstName: st.firstName,
    lastName: st.lastName,
    professionGrade: st.professionGrade,
    skills: Array.isArray(st.skills) ? st.skills.filter(Boolean) : [],
    interests: Array.isArray(st.interests) ? st.interests.filter(Boolean) : [],
    confirmedSkills: [],
  }));
}

export function educationLevelLabel(level) {
  const m = {
    BACHELOR: 'Бакалавриат',
    MASTER: 'Магистратура',
    SPECIALIST: 'Специалитет',
    POSTGRADUATE: 'Аспирантура',
  };
  return m[level] ?? level;
}
