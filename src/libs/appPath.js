const appBasePath = import.meta.env.BASE_URL.replace(/\/+$/, "");

export const appPath = (path = "/") =>
  `${appBasePath}/${path.replace(/^\/+/, "")}`;
