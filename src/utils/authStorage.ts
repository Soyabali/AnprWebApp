export const saveAuthTokens = (data: {
  access_token: string;
  refresh_token: string;
  token_type: string;
}) => {
  localStorage.setItem("access_token", data.access_token);
  localStorage.setItem("refresh_token", data.refresh_token);
  localStorage.setItem("token_type", data.token_type);
};

export const clearAuthTokens = () => {
  localStorage.clear();
};

export const getAccessToken = () =>
  localStorage.getItem("access_token");
