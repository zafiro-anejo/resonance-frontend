export async function listReserve(request, companyId) {
  return request(`/companies/${companyId}/reserve`);
}

export async function addToReserve(request, companyId, studentId) {
  return request(`/companies/${companyId}/reserve`, {
    method: 'POST',
    body: { studentId },
  });
}

export async function removeFromReserve(request, companyId, reserveEntryId) {
  return request(`/companies/${companyId}/reserve/${reserveEntryId}`, {
    method: 'DELETE',
  });
}

