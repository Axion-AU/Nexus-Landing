const NEWSLETTER_ENDPOINT = 'https://axionventures.com.au/api/newsletter';
const SOURCE = 'nexus-landing';
const CHECK_EMAIL_PATH = '/newsletter/check-your-email/';
const UNAVAILABLE = 'Subscriptions are unavailable right now. Please try again.';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function errorPage(message, status) {
  const safe = String(message)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return new Response(
    `<!doctype html><html lang="en-AU"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Subscription not sent | Nexus</title></head><body style="font-family:system-ui,sans-serif;background:#faf4f0;color:#141333;max-width:38rem;margin:12vh auto;padding:0 1.5rem;line-height:1.6"><h1>Subscription not sent</h1><p>${safe}</p><p><a href="/#updates" style="color:#2c35e5">Back to Nexus updates</a></p></body></html>`,
    {
      status,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      },
    },
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/newsletter') {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== 'POST') {
      return json({ ok: false, message: 'Use POST to subscribe.' }, 405);
    }

    const contentType = request.headers.get('content-type') ?? '';
    const isJson = contentType.includes('application/json');
    let email = '';
    let website = '';

    try {
      if (isJson) {
        const payload = await request.json();
        email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
        website = typeof payload.website === 'string' ? payload.website : '';
      } else {
        const form = await request.formData();
        email = String(form.get('email') ?? '').trim().toLowerCase();
        website = String(form.get('website') ?? '');
      }
    } catch {
      const message = 'The form could not be read. Please try again.';
      return isJson ? json({ ok: false, message }, 400) : errorPage(message, 400);
    }

    let upstream;
    try {
      upstream = await fetch(NEWSLETTER_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'User-Agent': 'Axion-Venture-Landing-Newsletter/1.0',
        },
        body: JSON.stringify({ email, website, interests: ['products'], source: SOURCE }),
        signal: AbortSignal.timeout(10000),
      });
    } catch (error) {
      console.error('Newsletter upstream request failed', error);
      return isJson ? json({ ok: false, message: UNAVAILABLE }, 502) : errorPage(UNAVAILABLE, 502);
    }

    let data = {};
    try {
      data = await upstream.json();
    } catch {
      data = {};
    }

    if (!upstream.ok) {
      const message = typeof data.message === 'string' ? data.message : UNAVAILABLE;
      return isJson ? json({ ok: false, message }, upstream.status) : errorPage(message, upstream.status);
    }

    if (isJson) {
      return json(
        {
          ok: true,
          message:
            typeof data.message === 'string'
              ? data.message
              : 'Almost done. Check your email for the confirmation link.',
        },
        upstream.status,
      );
    }

    return new Response(null, {
      status: 303,
      headers: { Location: CHECK_EMAIL_PATH, 'Cache-Control': 'no-store' },
    });
  },
};
