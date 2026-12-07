import type { Metadata } from "next";
import {profile} from "@/content/profile";
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || (host ? 'https://' + host : 'http://localhost:3000'));
export function pageMeta(title:string, description:string, path:string): Metadata {
  const url = new URL(path, origin).href;
  const fullTitle = title.includes(profile.name) ? title : title + " | " + profile.name;
  const image = new URL("/share.png",origin).href;
  return {title:fullTitle,description,alternates:{canonical:url},
    openGraph:{title:fullTitle,description,url,type:"website",siteName:profile.name,images:[{url:image,width:1200,height:630,alt:"Bhavyansh Tomar • Software Engineer"}]},
    twitter:{card:"summary_large_image",title:fullTitle,description,images:[image]}};
}
