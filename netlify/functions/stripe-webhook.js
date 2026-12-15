const Stripe = require('stripe');

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export default async (request, context) => {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const sig = request.headers.get('stripe-signature');
  const body = await request.text();

  let event;
  try {
    if (webhookSecret) {
      event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
    } else {
      event = JSON.parse(body);
    }
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return new Response(JSON.stringify({ error: `Webhook error: ${err.message}` }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // Handle successful payment
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;

    const userid = session.client_reference_id;
    const credits = parseInt(session.metadata?.credits || '0', 10);
    const planId = session.metadata?.plan_id;

    if (!userid || !credits) {
      console.error('Missing userid or credits in session metadata');
      return new Response(JSON.stringify({ error: 'Invalid session data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Call payment-ocr backend to add credits
    const OCR_API_URL = process.env.OCR_API_URL || 'https://paymnet-image-ocr.onrender.com';
    try {
      const res = await fetch(`${OCR_API_URL}/credits/purchase`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userid,
          credits,
          plan_id: planId,
          stripe_session_id: session.id,
          payment_intent_id: session.payment_intent,
          amount_paid: session.amount_total,
          currency: session.currency,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: `HTTP ${res.status}` }));
        console.error('Failed to add credits:', err);
        return new Response(JSON.stringify({ error: 'Failed to credit user account' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        });
      }

      console.log(`Credited ${credits} credits to user ${userid} for session ${session.id}`);
    } catch (err) {
      console.error('Error calling credits endpoint:', err);
      return new Response(JSON.stringify({ error: 'Internal server error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      });
    }
  }

  return new Response(JSON.stringify({ received: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const config = {
  path: '/api/stripe-webhook',
};