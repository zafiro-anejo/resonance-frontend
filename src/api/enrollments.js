export async function enrollToActivity(request, activityId, { comment } = {}) {
  return request(`/companies/activities/view/${activityId}/enrollments`, {
    method: 'POST',
    body: { comment: comment ?? null },
  });
}

export async function listMyEnrollments(request, studentId) {
  return request(`/students/${studentId}/enrollments`);
}

export async function cancelEnrollment(request, studentId, enrollmentId) {
  return request(`/students/${studentId}/enrollments/${enrollmentId}/cancel`, {
    method: 'POST',
    body: {},
  });
}

