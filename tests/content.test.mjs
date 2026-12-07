import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import ts from "typescript";
async function loadData(name) {
  const source=await readFile(new URL("../content/"+name+".ts",import.meta.url),"utf8");
  const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext}}).outputText;
  return import("data:text/javascript;base64,"+Buffer.from(js).toString("base64"));
}
const {cases}=await loadData("cases");
const {links,metrics}=await loadData("profile");
test("each case resolves to a distinct static route",()=>{
  assert.equal(new Set(cases.map(c=>c.slug)).size,cases.length);
  for(const c of cases){assert.match(c.slug,/^[a-z0-9-]+$/);assert.ok(c.summary && c.lifecycle && c.validation)}
});
test("diagrams reference existing nodes and expose text alternatives",()=>{
  for(const c of cases){
    assert.ok(c.architecture.length);
    for(const d of c.architecture){
      const nodes=d.rows.flat();
      assert.ok(d.title && d.caption && nodes.length);
      for(const edge of d.edges)for(const i of edge)assert.ok(Number.isInteger(i)&&i>=0&&i<nodes.length,c.slug);
    }
  }
});
test("learning projects carry explicit status and professional metrics retain units",()=>{
  for(const slug of ["support-ai","eventflux"])assert.equal(cases.find(c=>c.slug===slug)?.status,"Planned");
  assert.ok(metrics.some(metric=>/capacity/i.test(metric.label)));
  assert.ok(metrics.some(metric=>/burst/i.test(metric.label)));
});
test("configured contact links have publishable schemes",()=>{
  if(links.email)assert.match(links.email,/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  for(const url of [links.linkedin,...links.other.map(l=>l.url)].filter(Boolean))assert.equal(new URL(url).protocol,"https:");
  if(links.resume)assert.match(links.resume,/^\/[\w/-]+\.pdf$/);
});
