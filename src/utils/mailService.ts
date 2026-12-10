/**
 * Frontend client for 3 Axial GoDaddy Resend Mail endpoint (/api/send-mail.php).
 *
 * Server-side routing inside /api/send-mail.php guarantees:
 *   - "career"                  -> career@3axialsteeldetail.com (PDF resume only)
 *   - "contact"|"bid"|"enquiry" -> info@3axialsteeldetail.com
 */

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

export async function validatePdfResume(
  file: File
): Promise<{ ok: true } | { ok: false; error: string }> {
  const lowerName = file.name.toLowerCase();
  const isPdfMime = file.type === 'application/pdf' || file.type === 'application/x-pdf' || file.type === '';
  if (!lowerName.endsWith('.pdf') || !isPdfMime) {
    return { ok: false, error: 'Only PDF (.pdf) files are accepted for resumes.' };
  }
  if (file.size <= 0) {
    return { ok: false, error: 'Selected PDF file is empty.' };
  }
  if (file.size > MAX_RESUME_BYTES) {
    return { ok: false, error: 'Resume PDF must be 5 MB or smaller.' };
  }

  try {
    const header = await file.slice(0, 5).text();
    if (header !== '%PDF-') {
      return { ok: false, error: 'Selected file is not a valid PDF document.' };
    }
  } catch {
    return { ok: false, error: 'Could not read the selected PDF file.' };
  }

  return { ok: true };
}

export interface CareerMailPayload {
  type: 'career';
  jobTitle: string;
  department: string;
  location: string;
  name: string;
  email: string;
  phone: string;
  experience: string;
  resumeFile?: File | null;
}

export interface GeneralMailPayload {
  type: 'contact' | 'bid' | 'enquiry';
  name: string;
  email: string;
  phone?: string;
  company?: string;
  scope?: string;
  standards?: string;
  notes?: string;
}

export async function sendMailViaResend(
  payload: CareerMailPayload | GeneralMailPayload
): Promise<{ ok: true; routedTo?: string } | { ok: false; error: string }> {
  try {
    let response: Response;

    if (payload.type === 'career') {
      const form = new FormData();
      form.append('type', 'career');
      form.append('jobTitle', payload.jobTitle);
      form.append('department', payload.department);
      form.append('location', payload.location);
      form.append('name', payload.name);
      form.append('email', payload.email);
      form.append('phone', payload.phone);
      form.append('experience', payload.experience);
      if (payload.resumeFile) {
        form.append('resume', payload.resumeFile, payload.resumeFile.name);
      }

      response = await fetch('/api/send-mail.php', {
        method: 'POST',
        body: form,
      });
    } else {
      response = await fetch('/api/send-mail.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }

    const rawText = await response.text();
    let json: { ok?: boolean; error?: string; routedTo?: string } = {};
    try {
      json = JSON.parse(rawText) as { ok?: boolean; error?: string; routedTo?: string };
    } catch {
      return {
        ok: false,
        error:
          response.status === 404
            ? 'Mail endpoint unavailable in local preview — works once deployed with PHP on GoDaddy.'
            : 'Unexpected response from mail server. Please try again.',
      };
    }

    if (!response.ok || !json.ok) {
      return {
        ok: false,
        error: json.error || 'Could not send message right now. Please try again.',
      };
    }

    return { ok: true, routedTo: json.routedTo };
  } catch {
    return {
      ok: false,
      error: 'Network error while connecting to mail service. Please check your connection.',
    };
  }
}
