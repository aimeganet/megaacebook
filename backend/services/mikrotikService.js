import { RouterOSAPI } from 'routeros-client';

export async function applyQuotaAndBandwidth({ username, gbAmount }) {
  const host = process.env.MT_HOST;
  if (!host || !username) return { skipped: true };

  const api = new RouterOSAPI({
    host,
    user: process.env.MT_USER,
    password: process.env.MT_PASSWORD,
    port: Number(process.env.MT_PORT || 8728)
  });

  const bytes = gbAmount * 1024 * 1024 * 1024;

  try {
    await api.connect();
    const hotspot = api.menu('/ip/hotspot/user');
    await hotspot.set({
      '.id': username,
      limitBytesTotal: bytes,
      rateLimit: process.env.MT_RATE_LIMIT || '10M/10M'
    });
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  } finally {
    await api.close();
  }
}
