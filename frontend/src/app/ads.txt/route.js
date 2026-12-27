export function GET() {
  const clientId = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '').trim();
  const pubId = clientId.startsWith('ca-') ? clientId.slice(3) : clientId;

  const body = pubId
    ? `google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`
    : '# Set NEXT_PUBLIC_ADSENSE_CLIENT_ID (e.g. ca-pub-XXXXXXXXXXXXXXXX) to publish your Google AdSense ads.txt record.\n';

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
