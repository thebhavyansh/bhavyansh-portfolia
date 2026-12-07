"use client";
import {useRef,useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Sun,Moon,Menu,X,Mail} from "lucide-react";
import {motion,useReducedMotion} from "motion/react";
const nav = [["Overview","/"],["Experience","/experience"],["Projects","/projects"],["About","/about"]];
export default function Navigation(){
  const [menu,setMenu]=useState(false);
  const path=usePathname();
  const reduced=useReducedMotion();
  const trigger=useRef<HTMLButtonElement>(null);
  function theme(){
    const next=document.documentElement.dataset.theme!=="light";
    document.documentElement.dataset.theme=next?"light":"dark";
    try{localStorage.setItem("theme",next?"light":"dark")}catch{}
  }
  function close(){setMenu(false)}
  return <header className="siteheader" onKeyDown={e=>{if(e.key==="Escape" && menu){close();trigger.current?.focus()}}}>
    <div className="wrap navrow"><Link href="/" className="brand" onClick={close}><span className="brandmark" aria-hidden="true">bt<span>.</span></span>Bhavyansh Tomar</Link>
    <nav id="site-nav" aria-label="Main" className={menu?"navlinks open":"navlinks"}>{nav.map(([label,href])=>{
      const active=href==="/"?path===href:path.startsWith(href);
      return <Link key={href} href={href} aria-current={active?"page":undefined} onClick={close}>{label}</Link>
    })}</nav>
    <div className="navtools"><motion.button whileTap={reduced?undefined:{scale:.93}} className="iconbtn" onClick={theme} aria-label="Switch color theme"><Moon className="theme-moon" size={18}/><Sun className="theme-sun" size={18}/></motion.button>
    <a className="navcontact" href="#contact" onClick={close}><Mail size={15}/>Contact</a>
    <button ref={trigger} className="menubtn iconbtn" onClick={()=>setMenu(!menu)} aria-controls="site-nav" aria-expanded={menu} aria-label={menu?"Close navigation":"Open navigation"}>{menu?<X/>:<Menu/>}</button></div></div></header>
}
