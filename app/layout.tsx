import type {ReactNode} from "react";
import {GeistSans} from "geist/font/sans";
import {GeistMono} from "geist/font/mono";
import {links,profile} from "@/content/profile";
import {origin,pageMeta} from "@/lib/meta";
import Navigation from "@/components/Navigation";
import "./globals.css";
export const metadata=pageMeta(profile.name+" · Software Engineer",profile.description,"/");
export default function RootLayout({children}:{children:ReactNode}){
  return <html lang="en" suppressHydrationWarning className={GeistSans.variable+" "+GeistMono.variable}><head><script dangerouslySetInnerHTML={{__html:'try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="light"?"light":"dark"}catch{}'}}/></head><body>
    <a className="skip" href="#main-content">Skip to content</a><Navigation/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:profile.name,jobTitle:profile.role,worksFor:{"@type":"Organization",name:profile.company},url:origin.href}).replace(/</g,"\\u003c")}}/>{children}
    <footer id="contact"><div className="wrap foot"><div><span className="eyebrow">Contact</span><h2>Get in touch<span>.</span></h2>
    <p>{links.email||links.linkedin?"For engineering opportunities and technical conversations.":"Professional contact details are awaiting approval."}</p></div><div className="footlinks">
    {links.email&&<a href={'mailto:'+links.email}>Email Bhavyansh</a>}{links.linkedin&&<a href={links.linkedin}>LinkedIn</a>}{links.resume&&<a href={links.resume} download>Download résumé</a>}{links.other.map(link=><a key={link.url} href={link.url}>{link.label}</a>)}</div></div><div className="wrap endline"><span>Bhavyansh Tomar</span><span>Engineering portfolio</span></div></footer>
    </body></html>
}
