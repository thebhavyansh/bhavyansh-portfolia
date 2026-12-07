import Link from "next/link";
export default function NotFound(){return <main className="wrap section" id="main-content"><span className="eyebrow">404</span><h1>Page unavailable</h1><p>This address doesn’t match a portfolio page.</p><Link className="eyebrow" href="/projects">Browse projects</Link></main>}
