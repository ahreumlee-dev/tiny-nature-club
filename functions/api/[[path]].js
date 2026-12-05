export async function onRequest(context) {
  const { request, env } = context;

  const url = new URL(request.url);
  const backend = new URL(env.BACKEND_URL);

  url.protocol = backend.protocol;
  url.host = backend.host;

  return fetch(new Request(url.toString(), request));
}
