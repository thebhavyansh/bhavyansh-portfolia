// Run against the local production preview. Set CHROME_PATH to use installed Chrome.
import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import assert from "node:assert/strict";
const base=process.env.PREVIEW_URL || "http://127.0.0.1:4173";
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || undefined});
const issues=[];
const seen=new Set();
try {
  const context=await browser.newContext({viewport:{width:1440,height:960}});
  const page=await context.newPage();
  page.on("pageerror",e=>issues.push(e.message));
  page.on("console",msg=>{if(msg.type()==="error")issues.push(msg.text())});
  const sitemap=await (await page.request.get(base+"/sitemap.xml")).text();
  const paths=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
  assert.ok(paths.length>=9);
  for(const width of [1440,768,375]){
    await page.setViewportSize({width,height:900});
    for(const path of paths){
      assert.equal((await page.goto(base+path)).status(),200);
      await page.locator("main h1").waitFor();
      assert.equal(await page.locator("main h1").count(),1);
      assert.ok(await page.title());
      assert.equal(new URL(await page.locator('link[rel="canonical"]').getAttribute("href")).pathname,path);
      const over=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
      if(over)issues.push("Horizontal overflow "+width+" "+path);
      for(const href of await page.locator("a[href]").evaluateAll(els=>els.map(el=>el.getAttribute("href")))){
        if(href.startsWith("#")){if(!await page.locator(href).count())issues.push("Missing target "+path+href)}
        else if(href.startsWith("/"))seen.add(href);
      }
      if(width===1440){
        const findings=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
        for(const v of findings.violations)issues.push(path+" "+v.id+" "+v.nodes.map(n=>n.target).join(" "));
      }
    }
  }
  await page.goto(base);
  await page.getByRole("button",{name:"Open navigation"}).click();
  await page.getByRole("navigation",{name:"Main",exact:true}).getByRole("link",{name:"Projects"}).click();
  const select=page.getByLabel("Filter by discipline");
  await select.selectOption({index:1});
  assert.ok(await page.locator(".inside-card").count()<paths.length-4);
  await page.getByRole("button",{name:"Switch color theme"}).click();
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"),"light");
  for(const path of paths){
    await page.goto(base+path);
    const result=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa"]).analyze();
    for(const v of result.violations)issues.push("light "+path+" "+v.id+" "+v.nodes.map(n=>n.target).join(" "));
  }
  for(const href of [...seen,"/icon.svg","/share.png","/robots.txt"])assert.equal((await page.request.get(base+href)).status(),200,href);
  assert.equal((await page.request.get(base+"/missing-case")).status(),404);
  if(process.env.SCREENSHOT_PATH){
    await page.goto(base);
    await page.getByRole("button",{name:"Switch color theme"}).click();
    await page.setViewportSize({width:1440,height:960});
    await page.screenshot({path:process.env.SCREENSHOT_PATH});
  }
  console.log(paths.length+" routes checked at three widths. "+issues.length+" issues.");
  assert.deepEqual(issues,[]);
}finally{await browser.close()}
