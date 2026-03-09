export function isAuthed(): boolean {
  return Boolean(localStorage.getItem('access_token'))
}

export function logout(): void {
  localStorage.removeItem('access_token')
  localStorage.removeItem('user_role')
  localStorage.removeItem('display_name')
}
