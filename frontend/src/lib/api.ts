// const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";
// 30 Nov: the API is the PHP one in public/api/, served from the same site (demo.meriity.com/api). On the live site it is
// always same-origin "/api", whatever was set at build time, so a build can't end up posting to a developer's computer
// again. NEXT_PUBLIC_API_URL only applies while the site runs on localhost (e.g. http://localhost:8000/api).
const DEV_API = process.env.NEXT_PUBLIC_API_URL;

export function apiBase(): string {
  if (typeof window !== "undefined" && DEV_API && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)) return DEV_API.replace(/\/+$/, "");
  return "/api";
}

export class ApiError extends Error {
  constructor(message: string, public status: number, public errors?: Record<string, string[]>) {
    super(message);
  }
}

const page = () => (typeof window !== "undefined" ? window.location.pathname : undefined);

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const isForm = typeof FormData !== "undefined" && init?.body instanceof FormData;
  const res = await fetch(`${apiBase()}${path}`, {
    credentials: "include",
    ...init,
    // Multipart uploads set their own Content-Type (with the boundary).
    headers: isForm ? { ...init?.headers } : { "Content-Type": "application/json", ...init?.headers },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.message ?? "Request failed", res.status, data.errors);
  return data as T;
}

const json = (body: object) => JSON.stringify({ page: page(), ...body });

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  // message: string;
  message?: string;
  // Added 30 Nov: stored in their own columns instead of being folded into the message.
  website?: string;
  /** Which form or page it came from, e.g. "Law firms page". */
  source?: string;
  /** Any extra fields (Growth Score result, selected service…), shown as a list in the admin panel. */
  meta?: Record<string, string>;
  /** Spam trap value (empty for people). */
  _hp?: string;
};

export type DownloadPayload = { name: string; email: string; company?: string; resource: string; subscribe?: boolean; _hp?: string };

export const api = {
  submitContact: (body: ContactPayload) => request<{ id: number; message: string }>("/contact", { method: "POST", body: json(body) }),
  // subscribe: (email: string) => request<{ message: string }>("/newsletter", { method: "POST", body: JSON.stringify({ email }) }),
  subscribe: (email: string, extra?: { firstName?: string; source?: string; _hp?: string }) =>
    request<{ message: string }>("/newsletter", { method: "POST", body: json({ email, ...extra }) }),
  requestDownload: (body: DownloadPayload) => request<{ message: string }>("/downloads", { method: "POST", body: json(body) }),
  /** Careers form, sent as multipart so the CV file goes with it. */
  apply: (form: FormData) => {
    if (!form.get("page") && page()) form.set("page", page()!);
    return request<{ id: number; message: string }>("/applications", { method: "POST", body: form });
  },
};
