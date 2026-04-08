import { SITE } from "./constants";

type LeadEmailInput = {
  name: string;
  email: string;
  phone: string;
  address: string;
  service: string;
  message: string;
  lat?: number | null;
  lng?: number | null;
  place_id?: string | null;
};

export function buildLeadSubject(input: LeadEmailInput) {
  return `[Lead] ${SITE.shortName} - ${input.name} - ${input.service}`;
}

export function buildLeadEmailHtml(input: LeadEmailInput) {
  const mapsKey =
    process.env.GOOGLE_MAPS_SERVER_KEY ||
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    "";

  const hasCoords = input.lat != null && input.lng != null;
  const coords = hasCoords ? `${input.lat},${input.lng}` : "";

  const satellite = hasCoords
    ? `https://maps.googleapis.com/maps/api/staticmap?center=${coords}&zoom=19&size=600x400&maptype=satellite&markers=color:red%7C${coords}&key=${mapsKey}`
    : "";
  const streetView = hasCoords
    ? `https://maps.googleapis.com/maps/api/streetview?size=600x400&location=${coords}&key=${mapsKey}`
    : "";
  const openMaps = hasCoords
    ? `https://www.google.com/maps/search/?api=1&query=${coords}`
    : "";
  const hiRes = hasCoords
    ? `https://maps.googleapis.com/maps/api/staticmap?center=${coords}&zoom=20&size=1280x1280&scale=2&maptype=satellite&markers=color:red%7C${coords}&key=${mapsKey}`
    : "";
  const measure = hasCoords
    ? `https://www.google.com/maps/dir/?api=1&origin=${coords}&destination=${coords}`
    : "";
  const earth = hasCoords
    ? `https://earth.google.com/web/@${input.lat},${input.lng},200a,500d,35y,0h,45t,0r`
    : "";

  const propertyBlock = hasCoords
    ? `
      <h3 style="margin:24px 0 8px;font-family:Arial,sans-serif;color:#111;">Property Imagery</h3>
      <div>
        <img src="${satellite}" alt="Satellite aerial" style="max-width:600px;width:100%;border:1px solid #ddd;border-radius:6px;display:block;margin-bottom:8px;" />
        <img src="${streetView}" alt="Street View" style="max-width:600px;width:100%;border:1px solid #ddd;border-radius:6px;display:block;" />
      </div>
      <h3 style="margin:24px 0 8px;font-family:Arial,sans-serif;color:#111;">Estimator Tools</h3>
      <ul style="font-family:Arial,sans-serif;font-size:14px;line-height:1.7;color:#111;">
        <li><a href="${openMaps}">Open in Google Maps</a></li>
        <li><a href="${hiRes}">High-Res Satellite (print)</a></li>
        <li><a href="${measure}">Measure Distance</a></li>
        <li><a href="${earth}">Open in Google Earth</a></li>
      </ul>`
    : `<p style="font-family:Arial,sans-serif;color:#666;font-size:13px;">No coordinates captured for this lead.</p>`;

  return `
  <div style="font-family:Arial,sans-serif;max-width:680px;margin:0 auto;padding:24px;color:#111;">
    <h2 style="color:#79C53D;margin:0 0 16px;">New Lead — ${SITE.name}</h2>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:6px 0;color:#555;width:120px;">Name</td><td style="padding:6px 0;"><strong>${input.name}</strong></td></tr>
      <tr><td style="padding:6px 0;color:#555;">Email</td><td style="padding:6px 0;"><a href="mailto:${input.email}">${input.email}</a></td></tr>
      <tr><td style="padding:6px 0;color:#555;">Phone</td><td style="padding:6px 0;"><a href="tel:${input.phone}">${input.phone}</a></td></tr>
      <tr><td style="padding:6px 0;color:#555;">Address</td><td style="padding:6px 0;">${input.address}</td></tr>
      <tr><td style="padding:6px 0;color:#555;">Service</td><td style="padding:6px 0;"><strong>${input.service}</strong></td></tr>
      <tr><td style="padding:6px 0;color:#555;vertical-align:top;">Message</td><td style="padding:6px 0;white-space:pre-wrap;">${input.message || "(none)"}</td></tr>
    </table>
    ${propertyBlock}
    <hr style="border:none;border-top:1px solid #eee;margin:24px 0;" />
    <p style="font-size:12px;color:#999;">Sent from ${SITE.domain} contact form.</p>
  </div>`;
}
