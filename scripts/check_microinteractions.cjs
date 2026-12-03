// Run with Playwright available to Node. An explicit module path is also accepted.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const output = process.argv[2];
const url = pathToFileURL(path.resolve(__dirname, "../assets/microinteraction-lab/index.html")).href;
const results = { cases: [], errors: [], frameSample: null };

async function centre(page, selector) {
  const item = page.locator(selector);
  await item.scrollIntoViewIfNeeded();
  const box = await item.boundingBox();
  assert(box, selector);
  return [box.x + box.width / 2, box.y + box.height / 2];
}
async function tap(page, selector) { await page.mouse.click(...await centre(page, selector)); }
const attribute = (page, selector, key) => page.locator(selector).getAttribute(key);
const focused = page => page.evaluate(() => document.activeElement.id);
const rowY = page => page.locator("#following-row").evaluate(n => n.getBoundingClientRect().top + scrollY);
const round = value => Math.round(value * 10) / 10;

async function exercise(browser, mode, reduced, width) {
  const context = await browser.newContext({
    offline:true, viewport:{width,height:width < 500 ? 820 : 900}, reducedMotion:reduced ? "reduce" : "no-preference"
  });
  try {
    const p = await context.newPage();
    p.setDefaultTimeout(4000);
    p.on("pageerror", error => results.errors.push(error.message));
    await p.goto(url);
    await p.locator("label:has(#mode-" + mode + ")").click();
    assert.equal(await attribute(p, "html", "data-mode"), mode);
    const record = {mode, reduced, width, checks:[]};
    const checked = name => record.checks.push(name);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const resting = await p.locator("#action").evaluate(n => getComputedStyle(n).backgroundColor);
    const [x,y] = await centre(p,"#action");
    for (let i=0;i<4;i++) { await p.mouse.move(x,y); await p.mouse.move(1,1); }
    await p.waitForTimeout(590);
    assert.equal(await p.locator("#action").evaluate(n => getComputedStyle(n).backgroundColor),resting);
    await p.mouse.move(x,y); await p.mouse.down();
    assert.equal(await p.locator("#action-count").textContent(),"0");
    await p.mouse.move(1,1); await p.mouse.up();
    assert.equal(await p.locator("#action-count").textContent(),"0");
    await tap(p,"#action");await p.locator("#action").focus();await p.keyboard.press("Space");
    await p.locator("#disable-action").check();assert(await p.locator("#action").isDisabled());
    await tap(p,"#action");
    assert.equal(await p.locator("#action-count").textContent(),"2");checked("按钮移入移出、按住拖走、松开、空格和禁用");

    const switchPos=await centre(p,"#notify-switch");
    for(let i=0;i<5;i++) await p.mouse.click(...switchPos);
    assert.equal(await attribute(p,"#notify-switch","aria-checked"),"true");
    await p.locator("#notify-switch").focus();await p.keyboard.press("Space");
    assert.equal(await attribute(p,"#notify-switch","aria-checked"),"false");
    assert.match(await p.locator("#switch-state").textContent(),/关/);
    if(reduced||mode==="direct") assert.equal(await p.locator(".switch-thumb").evaluate(n=>getComputedStyle(n).transitionDuration),"0s");
    checked("开关五连点后键盘反向、文字与语义同步");

    await tap(p,"#menu-trigger");await p.keyboard.press("Escape");await tap(p,"#menu-trigger");
    assert.equal(await attribute(p,"#menu-trigger","aria-expanded"),"true");
    await p.mouse.click(2,2);
    assert.equal(await attribute(p,"#menu-trigger","aria-expanded"),"false");
    assert(await p.locator("#menu").evaluate(n=>n.inert && getComputedStyle(n).pointerEvents==="none"));
    await p.locator("#menu-trigger").focus();await p.keyboard.press("ArrowDown");
    assert(await p.locator("#menu").evaluate(n=>n.contains(document.activeElement)));
    await p.keyboard.press("End");await p.keyboard.press("Enter");
    assert.match(await p.locator("#menu-result").textContent(),/XLSX/);
    assert.equal(await focused(p),"menu-trigger");checked("菜单外点、键盘、退场重开与点击穿透");

    await tap(p,"#dialog-trigger");await p.keyboard.press("Escape");
    assert.equal(await focused(p),"dialog-trigger");
    const triggerPoint=await centre(p,"#dialog-trigger");
    assert(await p.evaluate(([x,y])=>!!document.elementFromPoint(x,y)?.closest("#dialog-trigger"),triggerPoint));
    await p.mouse.click(...triggerPoint);await p.waitForTimeout(950);
    assert.equal(await attribute(p,"#dialog-layer","data-open"),"true");
    for(let i=0;i<5;i++){await p.keyboard.press("Tab");assert(await p.locator("#dialog").evaluate(n=>n.contains(document.activeElement)));}
    await p.locator("#dialog-note").fill("验证：新的备注");await tap(p,"#dialog-accept");
    assert.match(await p.locator("#dialog-result").textContent(),/新的备注/);
    assert.equal(await focused(p),"dialog-trigger");checked("弹窗进入中关闭、退出中立即重开、焦点循环与业务结果");

    await p.locator("#tab-0").focus();await p.keyboard.press("End");await p.keyboard.press("Home");await p.keyboard.press("ArrowRight");
    assert.equal(await focused(p),"tab-1");assert.equal(await attribute(p,"#tab-1","aria-selected"),"true");
    assert(await p.locator("#panel-1").isVisible());assert.equal(await p.locator("[role=tabpanel]:visible").count(),1);
    await p.waitForTimeout(720);
    const marker=await p.locator("#tab-marker").boundingBox(),tab=await p.locator("#tab-1").boundingBox();
    assert(Math.abs((marker.x+marker.width/2)-(tab.x+tab.width/2))<2);checked("标签越项、反向、选中标记与唯一正文");

    await centre(p,"#disclosure-trigger");
    const baseline=await rowY(p);
    await tap(p,"#disclosure-trigger");await p.waitForTimeout(50);const during=await rowY(p);
    await tap(p,"#disclosure-trigger");await tap(p,"#disclosure-trigger");await p.waitForTimeout(850);
    const opened=await rowY(p);
    assert(opened>baseline+20);
    const overlapping=await p.evaluate(()=>{
      const body=document.querySelector("#disclosure-panel").getBoundingClientRect();
      return body.bottom>document.querySelector("#following-row").getBoundingClientRect().top+1;
    });
    assert.equal(overlapping,false);
    await tap(p,"#disclosure-trigger");await p.keyboard.press("Tab");assert.notEqual(await focused(p),"fold-check");
    await p.waitForTimeout(820);
    assert(Math.abs(await rowY(p)-baseline)<1.5);record.foldOffsetPx=[0,round(during-baseline),round(opened-baseline)];
    checked("折叠中反向、下行实际占位、收口无叠压或隐藏焦点");
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    results.cases.push(record);
  } finally {await context.close();}
}

async function measure(browser) {
  const ctx=await browser.newContext({offline:true,viewport:{width:1280,height:900}});
  try {
    const p=await ctx.newPage();await p.goto(url);const pos=await centre(p,"#notify-switch");
    await p.evaluate(()=>{
      const knob=document.querySelector(".switch-thumb");
      const x=()=>new DOMMatrix(getComputedStyle(knob).transform==="none"?undefined:getComputedStyle(knob).transform).m41;
      window.sample=new Promise(resolve=>{
        document.querySelector("#notify-switch").addEventListener("click",e=>{
          const start=e.timeStamp,rows=[];
          function sample(t){rows.push([t-start,x()]);if(t-start<340)requestAnimationFrame(sample);else resolve(rows);}
          requestAnimationFrame(sample);
        },{once:true});
      });
    });
    await p.mouse.click(...pos);
    const samples=await p.evaluate(()=>window.sample);
    const end=samples.at(-1)[1];
    const first=samples.find(v=>v[0]>=0 && v[1]>.01),settled=samples.find(v=>v[0]>=0 && Math.abs(v[1]-end)<.01);
    assert(first && settled && end>0);
    const gaps=samples.slice(1).map((r,i)=>r[0]-samples[i][0]);
    results.frameSample={component:"克制档开关",basis:"click 事件至 rAF 中读取圆点 transform；非屏幕光子时间",firstChangeMs:round(first[0]),settledMs:round(settled[0]),maxFrameGapMs:round(Math.max(...gaps)),gapsOver50ms:gaps.filter(v=>v>50).length,samples:samples.map(v=>v.map(round))};
  } finally {await ctx.close();}
}

(async()=>{
  const browser=await chromium.launch({channel:process.env.MOTION_BROWSER_CHANNEL||"msedge",headless:true});
  try {
    results.browser=browser.version();results.date=new Date().toISOString();results.platform=process.platform;
    for(const mode of ["direct","subtle","strong"]) await exercise(browser,mode,false,1280);
    await exercise(browser,"subtle",false,390);await exercise(browser,"strong",true,390);
    await measure(browser);assert.deepEqual(results.errors,[]);
    const json=JSON.stringify(results,null,2);if(output)fs.writeFileSync(output,json+"\n");console.log(json);
  } catch(e) {console.error(e);process.exitCode=1;} finally {await browser.close();}
})();
