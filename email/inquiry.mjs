/**
 * Contact form emails, sent through Gmail with an App Password. Guide: docs/contact-form-setup.md
 * Each inquiry sends two: the details to you, and a confirmation to the customer.
 * Runs on the server only. Never import this file from src/.
 */
import nodemailer from 'nodemailer';
import LOGO from './logo.mjs';

const OWNER = 'northshotm@gmail.com';
const BRAND = 'Northshot Media';
/** Stops a spammer from using up the daily Gmail allowance. Counted per running server, so it is a rough limit. */
const MAX_PER_HOUR = 20;
const recent = [];
const confirmedAt = new Map();

const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

export async function handleInquiry(request) {
  if (request.method !== 'POST') return reply(405, { ok: false, error: 'method' });
  // Only this website's own form may use it.
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? new URL(request.url).host;
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return reply(403, { ok: false, error: 'origin' });
  let d;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return reply(413, { ok: false, error: 'size' });
    d = clean(JSON.parse(raw));
  } catch {
    return reply(400, { ok: false, error: 'invalid' });
  }
  if (d.trap) return reply(200, { ok: true });
  if (!d.restaurant || !d.name || d.phone.replace(/\D/g, '').length < 7 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(d.email)) return reply(400, { ok: false, error: 'invalid' });

  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  if (!pass) {
    console.error('GMAIL_APP_PASSWORD is not set.');
    return reply(500, { ok: false, error: 'setup' });
  }
  const now = Date.now();
  while (recent.length && now - recent[0] > 3600000) recent.shift();
  if (recent.length >= MAX_PER_HOUR) return reply(429, { ok: false, error: 'busy' });
  recent.push(now);

  const gmail = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user: OWNER, pass }, connectionTimeout: 8000, socketTimeout: 8000 });
  const mail = (to, replyTo, subject, html, text) => gmail.sendMail({
    from: { name: BRAND, address: OWNER }, to: { name: '', address: to }, replyTo: { name: '', address: replyTo }, subject, html, text,
    attachments: [{ filename: 'northshot-media.png', content: LOGO, encoding: 'base64', cid: 'logo', contentDisposition: 'inline' }],
  });
  try {
    await mail(OWNER, d.email, `New inquiry: ${d.restaurant} (${d.package})`, ownerHtml(d), ownerText(d));
  } catch (err) {
    console.error('Inquiry email failed:', err.message);
    return reply(502, { ok: false, error: 'failed' });
  }
  // You already have the inquiry at this point, so a mistyped customer address must not turn it into an error.
  let confirmed = false;
  try {
    const key = d.email.toLowerCase();
    if (now - (confirmedAt.get(key) ?? 0) > 600000) {
      await mail(d.email, OWNER, `We received your inquiry, ${BRAND}`, customerHtml(d), customerText(d));
      confirmedAt.set(key, now);
    }
    confirmed = true;
  } catch (err) {
    console.error('Confirmation email failed:', err.message);
  }
  return reply(200, { ok: true, confirmed });
}

function clean(p) {
  var one = function (v, max) { return String(v || '').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max); };
  return {
    restaurant: one(p.restaurant_name, 120), name: one(p.contact_name, 120), email: one(p.email, 200), phone: one(p.phone, 40),
    location: one(p.restaurant_location, 200), instagram: one(p.instagram, 200), package: one(p.package, 40) || 'Not sure yet',
    date: date(one(p.preferred_date, 10)), notes: String(p.additional_information || '').trim().slice(0, 3000),
    page: one(p.sent_from_page, 120), trap: one(p.botcheck, 10),
  };
}

function date(v) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  return m ? new Date(+m[1], m[2] - 1, +m[3]).toLocaleDateString('en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '';
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** The customer's email repeats only short details with links removed, so the form can't be used to send people spam. */
function safe(s) {
  return s.replace(/(https?:\/\/|www\.)\S*/gi, '').replace(/\S+\.(com|net|org|ru|cn|info|xyz|top|io|co|ca)\b\S*/gi, '').trim().slice(0, 60);
}

function customerRows(d) {
  return [['Restaurant', safe(d.restaurant)], ['Location', safe(d.location)], ['Package', safe(d.package)], ['Preferred date', d.date]];
}

function ownerRows(d) {
  return [['Restaurant', d.restaurant], ['Contact', d.name], ['Email', d.email], ['Phone', d.phone], ['Location', d.location],
    ['Instagram', d.instagram], ['Package', d.package], ['Preferred date', d.date], ['Notes', d.notes], ['Sent from', d.page]];
}

function firstName(d) { return safe(d.name).split(' ')[0]; }

function customerHtml(d) {
  var hi = firstName(d);
  return layout('We have your details and will reply by email.',
    '<h1 style="' + H1 + '">We received your inquiry</h1>' +
    '<p style="' + P + '">Hi' + (hi ? ' ' + esc(hi) : '') + ', thank you for contacting Northshot Media. We have your details and will reply by email to plan your shoot.</p>' +
    rows(customerRows(d)) +
    '<p style="' + P + 'margin-top:24px;">Need to change something or add a detail? Just reply to this email.</p>',
    'You received this because this address was entered in the Northshot Media contact form. If that wasn’t you, you can ignore it.');
}

function ownerHtml(d) {
  return layout(d.restaurant + ', ' + d.package + (d.date ? ', ' + d.date : ''),
    '<h1 style="' + H1 + '">New inquiry from ' + esc(d.restaurant) + '</h1>' +
    rows(ownerRows(d)) +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:28px;"><tr><td style="background:#000000;border-radius:8px;">' +
    '<a href="mailto:' + encodeURIComponent(d.email).replace('%40', '@') + '?subject=' + encodeURIComponent('Your inquiry with Northshot Media') + '" style="display:inline-block;padding:14px 24px;font:bold 15px ' + FONT + ';color:#ffffff;text-decoration:none;">Reply to ' + esc(d.name) + '</a></td></tr></table>',
    'Sent by the contact form on your website.');
}

function text(rows) { return rows.filter(function (r) { return r[1]; }).map(function (r) { return r[0] + ': ' + r[1]; }).join('\n'); }
function customerText(d) {
  return 'Hi ' + firstName(d) + ',\n\nThank you for contacting Northshot Media. We have your details and will reply by email to plan your shoot.\n\n' +
    text(customerRows(d)) + '\n\nNeed to change something? Just reply to this email.\n\nNorthshot Media';
}
function ownerText(d) { return 'New inquiry\n\n' + text(ownerRows(d)); }

const FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";
const H1 = 'margin:0 0 16px;font:bold 24px/1.25 ' + FONT + ';color:#000000;letter-spacing:-0.3px;';
const P = 'margin:0 0 20px;font:16px/1.6 ' + FONT + ';color:#333333;';

function rows(rows) {
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">' +
    rows.filter(function (r) { return r[1]; }).map(function (r) {
      return '<tr><td valign="top" width="130" style="padding:12px 12px 12px 0;border-top:1px solid #e2e2e2;font:14px/1.5 ' + FONT + ';color:#666666;">' + r[0] +
        '</td><td valign="top" style="padding:12px 0;border-top:1px solid #e2e2e2;font:bold 14px/1.5 ' + FONT + ';color:#000000;word-break:break-word;">' + esc(r[1]).replace(/\n/g, '<br>') + '</td></tr>';
    }).join('') + '</table>';
}

function layout(preview, body, note) {
  return '<!doctype html><html lang="en"><body style="margin:0;padding:0;background:#f3f3f3;">' +
    '<div style="display:none;max-height:0;overflow:hidden;">' + esc(preview) + '</div>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f3f3;"><tr><td align="center" style="padding:32px 12px;">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden;">' +
    '<tr><td style="background:#000000;padding:26px 32px;"><img src="cid:logo" width="180" alt="Northshot Media" style="display:block;border:0;width:180px;height:auto;color:#ffffff;font:bold 18px ' + FONT + ';"></td></tr>' +
    '<tr><td style="padding:36px 32px;">' + body + '</td></tr></table>' +
    '<p style="max-width:496px;margin:20px auto 0;font:13px/1.6 ' + FONT + ';color:#666666;text-align:center;"><strong style="color:#000000;">Northshot Media</strong><br>Video and photo content for restaurants<br><br>' + note + '</p>' +
    '</td></tr></table></body></html>';
}
