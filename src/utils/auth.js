export const getSession = () => JSON.parse(localStorage.getItem('host_session'));
export const saveSession = (data) => localStorage.setItem('host_session', JSON.stringify(data));
export const clearSession = () => localStorage.removeItem('host_session');