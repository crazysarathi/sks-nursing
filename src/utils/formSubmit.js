/**
 * Honest static-frontend form submission helper.
 *
 * The original website submitted forms via PHP endpoints (js/mail.js & raster-admin/functions.php).
 * In this static React build, if a backend endpoint environment variable (e.g. VITE_ADMISSION_API_URL)
 * is configured, the form performs a real POST request and reports success only upon HTTP 2xx.
 * If no backend endpoint is configured, it NEVER fakes a successful submission; instead it returns
 * a clear 'unconfigured' state so the UI can guide the user to contact the college directly or
 * wire up the backend endpoint.
 */
export async function submitFormEndpoint(envKey, payload, isMultipart = false) {
  const endpoint = import.meta.env[envKey];

  if (!endpoint) {
    return {
      ok: false,
      unconfigured: true,
      message:
        'Online form submission requires connecting a backend mail/API endpoint. Your details have been validated — please contact the office directly by phone or email below.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: isMultipart ? undefined : { 'Content-Type': 'application/json' },
      body: isMultipart ? payload : JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        unconfigured: false,
        message: `Submission failed (HTTP ${response.status}). Please try again or contact us directly.`,
      };
    }

    return {
      ok: true,
      unconfigured: false,
      message: 'Thank you. Your submission has been received by SKS College of Nursing.',
    };
  } catch {
    return {
      ok: false,
      unconfigured: false,
      message: 'Unable to reach the submission server. Please check your connection or contact us directly.',
    };
  }
}

export function validateMobile(value) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 13;
}

export function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

