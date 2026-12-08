import type { APIRoute, GetStaticPaths } from 'astro';

export const getStaticPaths: GetStaticPaths = () => {
  const key = (import.meta.env.INDEXNOW_KEY || process.env.INDEXNOW_KEY || '').trim();
  if (!key || !/^[A-Za-z0-9-]{8,128}$/.test(key)) {
    return [];
  }
  return [{ params: { indexnowKey: key } }];
};

export const GET: APIRoute = ({ params }) => {
  return new Response(params.indexnowKey || '', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
