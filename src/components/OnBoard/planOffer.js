// Plan offer after a card was entered (server side: Gambot-BE Services/FirestoreService.PlanOffers.cs).
//
// AddPayment makes a random reference, sends it to Tranzila as "offerref" (Tranzila echoes it to our webhook, which marks this card session as saved) and parks it
// in sessionStorage; the thank-you page (PaymentSuccess) then asks the server whether the pace of use of the trial says a bigger plan is cheaper and, if the customer
// agrees, has it applied. The reference is the only credential of those two public calls: it never leaves this browser except to Tranzila and to our server.
// Plain axios on purpose (no login on these pages, so none of the app interceptors / tokens).
import axios from 'axios';

const API = 'https://gambot.azurewebsites.net/api/Webhooks';
const STORAGE_KEY = 'gambot_plan_offer';
const MAX_AGE_MS = 60 * 60 * 1000; // the server's offer is good for an hour after the card was saved

/** 192 random bits as 32 URL-safe characters, or null when the browser has no secure random source (then there is simply no offer - never a guessable reference). */
export const newPlanOfferRef = () => {
  try {
    const bytes = new Uint8Array(24);
    window.crypto.getRandomValues(bytes);
    let binary = '';
    bytes.forEach((b) => { binary += String.fromCharCode(b); });
    return window.btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return null;
  }
};

/** Parks the session of the add-card page that is about to open Tranzila. */
export const rememberPlanOfferSession = ({ organization, ref, currency }) => {
  try {
    if (!organization || !ref) return;
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ organization, ref, currency: currency === 'ILS' ? 'ILS' : 'USD', at: Date.now() }));
  } catch { /* storage blocked: no offer */ }
};

export const readPlanOfferSession = () => {
  try {
    const s = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY) || 'null');
    if (s && s.organization && s.ref && Date.now() - Number(s.at) < MAX_AGE_MS) return s;
  } catch { /* ignore */ }
  return null;
};

export const clearPlanOfferSession = () => {
  try { window.sessionStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
};

/** { status: 'pending' | 'none' | 'offer' | 'accepted' | 'declined', offer? } - never throws; any problem reads as 'none' so the thank-you page is never held up. */
export const fetchPlanOffer = async (session) => {
  try {
    const res = await axios.post(`${API}/GetPlanOffer`, { organization: session.organization, offerRef: session.ref }, { timeout: 15000 });
    return res?.data && res.data.status ? res.data : { status: 'none' };
  } catch {
    return { status: 'none' };
  }
};

/** { status: 'accepted' | 'declined' | 'none' | 'error', plan? } - 'error' leaves the offer open for another try. */
export const answerPlanOffer = async (session, accept) => {
  try {
    const res = await axios.post(`${API}/RespondPlanOffer`, { organization: session.organization, offerRef: session.ref, accept: !!accept }, { timeout: 30000 });
    return res?.data && res.data.status ? res.data : { status: 'error' };
  } catch {
    return { status: 'error' };
  }
};
