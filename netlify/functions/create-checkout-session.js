const Stripe = require('stripe');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

const PLANS = {
  starter: { credits: 50, amount: 50000, name: 'Starter Pack' },
  pro: { credits: 100, amount: 95000, name: 'Pro Pack' },
  enterprise: { credits: 200, amount: 180000, name: 'Enterprise Pack' }
};

export default async (request, context) => {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const sessionId = authHeader.slice(7);

  const OCR_API_URL = process.env.OCR_API_URL || 'https://paymnet-image-ocr.onrender.com';
  let user;
  try {
    const authRes = await fetch(`${OCR_API_URL}/auth/me`, {
      headers: { 'Authorization': `Bearer ${sessionId}` }
    });
    if (!authRes.ok) {
      return new Response(JSON.stringify({ error: 'Invalid session' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    user = await authRes.json();
  } catch (err) {
    console.error('Auth verification failed:', err);
    return new Response(JSON.stringify({ error: 'Auth service unavailable' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const { planId, successUrl, cancelUrl } = body;
  const plan = PLANS[planId];

  if (!plan) {
    return new Response(JSON.stringify({ error: 'Invalid plan' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'inr',
            product_data: {
              name: `${plan.name} - ${plan.credits} Credits`,
              description: `Purchase ${plan.credits} OCR credits for Mirage Vision`,
            },
            unit_amount: plan.amount,
          },
          quantity: 1,
        },
      ],
      success_url: successUrl || `${new URL(request.url).origin}/credits?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${new URL(request.url).origin}/credits?canceled=true`,
      client_reference_id: user.userid,
      metadata: {
        userid: user.userid,
        plan_id: planId,
        credits: plan.credits.toString(),
      },
      allow_promotion_codes: true,
      billing_address_collection: 'auto',
    });

    return new Response(JSON.stringify({ url: session.url, sessionId: session.id }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    console.error('Stripe session creation failed:', err);
    return new Response(JSON.stringify({ error: err.message || 'Failed to create checkout session' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};

export const config = {
  path: '/api/create-checkout-session',
};