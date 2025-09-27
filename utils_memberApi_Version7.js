export async function addMember(memberData) {
  const res = await fetch('/api/members', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(memberData),
  })
  return await res.json()
}

export async function updateMember(id, memberData) {
  const res = await fetch('/api/members', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...memberData }),
  })
  return await res.json()
}

export async function deleteMember(id) {
  const res = await fetch('/api/members', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  })
  return await res.json()
}

export async function getMembers() {
  const res = await fetch('/api/members')
  return await res.json()
}