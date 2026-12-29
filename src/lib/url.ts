const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Turns a site path such as "/projects/" into one that works under the deployed base path. */
export const url = (path: string) => `${base}/${path.replace(/^\//, '')}`;
