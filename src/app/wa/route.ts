import { NextResponse } from 'next/server';
import { whatsappLink } from '@/lib/utils';

export const dynamic = 'force-dynamic';

const DEFAULT_MSG =
  "Hi Crown Crumb! I'd like to order Christmas tins. Please send the pickup schedule.";

/**
 * GET /wa[?text=<message>]
 *
 * Short link that opens the Crown Crumb WhatsApp chat with a ready-made
 * message. Posters, captions and print ads use this instead of printing the
 * phone number, because messages typed to the number by hand do not reach
 * the shop, while this link does.
 */
export function GET(request: Request) {
  const text = new URL(request.url).searchParams.get('text')?.slice(0, 500);
  return NextResponse.redirect(whatsappLink(text || DEFAULT_MSG), 302);
}
