import { createServer } from 'vite';

export default async function startServer(config) {
  const { hostname, port } = new URL(config.projects[0].use.baseURL);
  const server = await createServer({
    server: { host: hostname, port: Number(port), strictPort: true },
  });

  try {
    await server.listen();
  } catch (error) {
    await server.close();
    throw error;
  }

  return () => server.close();
}
