import type { BrandProfile, ContentPack, WizardData } from "@/lib/types";

export const TOKEN_STORAGE_KEY = "contentclaw_token";
export const WORKSPACE_STORAGE_KEY = "contentclaw_workspace_id";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "";
const DEFAULT_WORKSPACE =
  process.env.NEXT_PUBLIC_DEFAULT_WORKSPACE_ID?.trim() || "1";

type ApiOptions = RequestInit & {
  auth?: boolean;
};

function buildUrl(path: string) {
  if (/^https?:\/\//.test(path)) {
    return path;
  }

  return API_BASE ? `${API_BASE}${path}` : path;
}

export function getStoredToken() {
  if (typeof window === "undefined") {
    return "";
  }

  return window.localStorage.getItem(TOKEN_STORAGE_KEY) ?? "";
}

export function getWorkspaceId() {
  if (typeof window === "undefined") {
    return DEFAULT_WORKSPACE;
  }

  return window.localStorage.getItem(WORKSPACE_STORAGE_KEY) ?? DEFAULT_WORKSPACE;
}

export function setMockSession(email: string) {
  if (typeof window === "undefined") {
    return;
  }

  const seed = btoa(`${email}:${Date.now()}`);
  window.localStorage.setItem(TOKEN_STORAGE_KEY, `mock_${seed}`);
  window.localStorage.setItem(WORKSPACE_STORAGE_KEY, DEFAULT_WORKSPACE);
}

export function clearSession() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export async function apiFetch<T>(path: string, options: ApiOptions = {}) {
  const { auth = true, headers, ...rest } = options;

  const requestHeaders = new Headers(headers ?? {});

  if (!requestHeaders.has("Content-Type") && rest.body) {
    requestHeaders.set("Content-Type", "application/json");
  }

  if (auth) {
    const token = getStoredToken();
    if (token) {
      requestHeaders.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(buildUrl(path), {
    ...rest,
    headers: requestHeaders
  });

  let payload: unknown = null;
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    payload = await response.json();
  } else {
    const text = await response.text();
    payload = text || null;
  }

  if (!response.ok) {
    const message =
      typeof payload === "object" && payload && "message" in payload
        ? String((payload as { message?: string }).message)
        : `Request failed (${response.status})`;

    throw new Error(message);
  }

  return payload as T;
}

export function wizardToBrandProfile(data: WizardData): BrandProfile {
  return {
    schema_version: 1,
    business_name: data.brand.business_name,
    niche: data.brand.niche,
    location: data.brand.location || undefined,
    audience: data.brand.audience,
    tone: data.brand.tone,
    tone_custom: data.brand.tone_custom || undefined,
    offers: data.brand.offers
      .filter((offer) => offer.name.trim())
      .map((offer) => ({
        name: offer.name.trim(),
        price: offer.price ? Number(offer.price) : undefined
      })),
    do_not_say: data.brand.do_not_say,
    links: {
      instagram: data.brand.links.instagram || undefined,
      website: data.brand.links.website || undefined
    }
  };
}

export async function getBrandProfile(workspaceId = getWorkspaceId()) {
  return apiFetch<BrandProfile>(`/api/workspaces/${workspaceId}/brand-profile`);
}

export async function saveBrandProfile(
  profile: BrandProfile,
  workspaceId = getWorkspaceId()
) {
  return apiFetch<BrandProfile>(`/api/workspaces/${workspaceId}/brand-profile`, {
    method: "POST",
    body: JSON.stringify(profile)
  });
}

export async function createAgent(data: WizardData, workspaceId = getWorkspaceId()) {
  return apiFetch(`/api/workspaces/${workspaceId}/agent`, {
    method: "POST",
    body: JSON.stringify({
      agent_name: data.agent_name,
      agent_persona: data.agent_persona,
      custom_persona: data.custom_persona || undefined,
      focuses: data.focuses
    })
  });
}

export async function connectTelegram(token: string, workspaceId = getWorkspaceId()) {
  return apiFetch(`/api/workspaces/${workspaceId}/integrations/telegram`, {
    method: "POST",
    body: JSON.stringify({ token })
  });
}

export async function triggerGeneration(
  week_of: string,
  workspaceId = getWorkspaceId()
) {
  return apiFetch(`/api/workspaces/${workspaceId}/content-packs/generate`, {
    method: "POST",
    body: JSON.stringify({
      week_of,
      constraints: {
        platforms: ["instagram", "tiktok"],
        posts_per_week: 7,
        include_reels: true
      }
    })
  });
}

export async function listContentPacks(workspaceId = getWorkspaceId()) {
  return apiFetch<ContentPack[]>(`/api/workspaces/${workspaceId}/content-packs`);
}

export async function getContentPack(packId: string) {
  return apiFetch<ContentPack>(`/api/content-packs/${packId}`);
}

export async function approveContentPack(
  packId: string,
  status: "approved" | "rejected",
  message?: string
) {
  return apiFetch(`/api/content-packs/${packId}/approve`, {
    method: "POST",
    body: JSON.stringify({ status, message: message || undefined })
  });
}
