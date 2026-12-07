import {origin} from "@/lib/meta";
export default function robots(){return {rules:{userAgent:"*",allow:"/"},sitemap:new URL("/sitemap.xml",origin).href}}
