/**
 * Tolguard: de Worker achter tolguard.com.
 *
 * Doet twee dingen:
 * 1. Stuurt bezoekers van de www-variant en andere gekoppelde domeinen door
 *    naar https://tolguard.com, met het pad erbij. Bezoekers zonder
 *    beveiligde verbinding (http) gaan daar ook heen.
 * 2. Laat al het andere over aan de bestanden in de map public.
 */

const HOOFDDOMEIN = 'tolguard.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Testadressen (workers.dev, localhost) blijven staan.
    const host = url.hostname.toLowerCase();
    const isTest = host.endsWith('.workers.dev') || host === 'localhost' || host === '127.0.0.1';
    if (!isTest && (host !== HOOFDDOMEIN || url.protocol === 'http:')) {
      return Response.redirect('https://' + HOOFDDOMEIN + url.pathname + url.search, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
