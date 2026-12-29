// The signed-in user and their access token, kept across page reloads.
const TOKEN_KEY = "token";
const USER_KEY = "user";

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const getUser = () => {
  if (!getToken()) return null;
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
};

export const saveSession = ({ token, user }) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

const DASHBOARDS = {
  admin: "/admin",
  company: "/dashboard/company",
  candidate: "/dashboard/candidate",
  expert: "/dashboard/candidate",
};

export const dashboardPath = (role) => DASHBOARDS[role] || "/";
