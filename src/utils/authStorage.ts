export const saveAuthTokens = (data: {
  access: string;
  refresh: string;
  features: string[];
}) => {
  localStorage.setItem("access_token", data.access);
  localStorage.setItem("refresh_token", data.refresh);
  localStorage.setItem("features", JSON.stringify(data.features));
};

export const clearAuthTokens = () => {
  localStorage.clear();
};

export const getAccessToken = () =>
  localStorage.getItem("access_token");
