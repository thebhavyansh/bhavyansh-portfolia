import type {MetadataRoute} from "next";
import {cases} from "@/content/cases";
import {origin} from "@/lib/meta";
export default function sitemap():MetadataRoute.Sitemap {
 return ["/","/experience","/projects","/about",...cases.map(c=>"/projects/"+c.slug)].map(path=>({url:new URL(path,origin).href}));
}
