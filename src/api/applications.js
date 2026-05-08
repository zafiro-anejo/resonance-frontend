export async function applyToVacancy(request, vacancyId, { comment } = {}) {
  return request(`/companies/vacancies/${vacancyId}/applications`, {
    method: 'POST',
    body: { comment: comment ?? null },
  });
}

export async function listMyApplications(request, studentId) {
  return request(`/students/${studentId}/applications`);
}

export async function withdrawApplication(request, studentId, applicationId) {
  return request(`/students/${studentId}/applications/${applicationId}/withdraw`, {
    method: 'POST',
    body: {},
  });
}

