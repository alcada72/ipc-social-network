"use client";
import { getSlug } from "@/utils/auth";
import { redirect } from "next/navigation";

export default function page() {
  const slug = getSlug();
  redirect("/" + slug);
  return null;
}
