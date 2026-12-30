import type { IAboutUsPageDescription } from "@/types/type";
import { apiUrl, authHeaders } from "@/utils/apiHelper";

const BASE_URL = "/api/cms/about-us-descriptions";

type AboutUsDescriptionInput = Omit<IAboutUsPageDescription, "id">;

export async function getAboutUsDescriptions(): Promise<IAboutUsPageDescription[]> {
  const res = await fetch(apiUrl(BASE_URL), {
    headers: authHeaders(),
    cache: "no-store",
   
  });

  if (!res.ok) {
    const json = await res.json().catch(() => ({}));
    throw new Error(json.error || "خطا در دریافت توضیحات صفحه درباره ما");
  }

  const raw = await res.json();
  return (Array.isArray(raw) ? raw : raw?.data ?? []) as IAboutUsPageDescription[];
}

export async function createAboutUsDescription(data: AboutUsDescriptionInput) {
  const res = await fetch(apiUrl(BASE_URL), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(data),
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(json.error || "خطا در ایجاد توضیح");
  return json;
}

export async function updateAboutUsDescription(
  id: number,
  data: AboutUsDescriptionInput,
) {
  const res = await fetch(apiUrl(`${BASE_URL}/${id}`), {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...authHeaders(),
    },
    body: JSON.stringify(data),
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(json.error || "خطا در بروزرسانی توضیح");
  return json;
}

export async function deleteAboutUsDescription(id: number) {
  const res = await fetch(apiUrl(`${BASE_URL}/${id}`), {
    method: "DELETE",
    headers: authHeaders(),
  });

  const json = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(json.error || "خطا در حذف توضیح");
  return json;
}
