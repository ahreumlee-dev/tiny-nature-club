export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (
      url.pathname === "/api" ||
      url.pathname.startsWith("/api/")
    ) {
      const backend = new URL(env.BACKEND_URL);

      url.protocol = backend.protocol;
      url.host = backend.host;

      return fetch(new Request(url.toString(), request));
    }

    return env.ASSETS.fetch(request);
  },
};
