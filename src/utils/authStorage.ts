export const saveAuthTokens = (data: {
  access: string;
  refresh: string;
  token_type: string;
  features: string[];
}) => {
  localStorage.setItem("access_token", data.access);
  localStorage.setItem("refresh_token", data.refresh);
  localStorage.setItem("token_type", data.token_type);
};

export const clearAuthTokens = () => {
  localStorage.clear();
};

export const getAccessToken = () =>
  localStorage.getItem("access_token");
