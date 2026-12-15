const Stripe = require('stripe');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

export default async (request, context) => {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }
  const sessionId = authHeader.slice(7);

  const OCR_API_URL = process.env.OCR_API_URL || 'https://paymnet-image-ocr.onrender.com';
  let user;
  try {
    const authRes = await fetch(`${OCR_API_URL}/auth/me`, { headers: { 'Authorization': `Bearer ${sessionId}` } });
    if (!authRes.ok) return new Response(JSON.stringify({ error: 'Invalid session' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    user = await authRes.json();
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Auth service unavailable' }), { status: 503, headers: { 'Content-Type': 'application/json' } });
  }

  const WELCOME_CREDITS = 5;
  try {
    // Record 5 welcome credits in DB via existing credits endpoint
    const res = await fetch(`${OCR_API_URL}/credits/purchase`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userid: user.userid,
        credits: WELCOME_CREDITS,
        plan_id: 'welcome',
        stripe_session_id: null,
        payment_intent_id: null,
        amount_paid: 0,
        currency: 'inr',
      }),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: `HTTP ${res.status}` }));
      return new Response(JSON.stringify({ error: err.detail || 'Failed to grant credits' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify({ granted: WELCOME_CREDITS }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Internal server error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};

export const config = {
  path: '/api/grant-welcome-credits',
};
