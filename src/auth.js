
export const login = (role) => {
  const token = btoa(JSON.stringify({user:"demo", role}));
  localStorage.setItem("token", token);
};
export const logout = ()=>localStorage.removeItem("token");
export const getUser = ()=>{
  const t = localStorage.getItem("token");
  if(!t) return null;
  return JSON.parse(atob(t));
};
