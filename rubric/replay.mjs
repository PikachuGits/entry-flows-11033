// 供具备 Playwright 环境的评测者重新采集，无需外部网址或业务接口。
import {chromium} from 'playwright'
import {prepare,save} from './matrix.mjs'
import {collect,inspect} from './session.mjs'
import {audit} from './audit.mjs'
const setup=prepare()
const browser=await chromium.launch({headless:true,timeout:30000})
try{
 await collect(setup,async(width,height)=>{
  const context=await browser.newContext({viewport:{width,height},acceptDownloads:true,deviceScaleFactor:1})
  const page=await context.newPage()
  page.setDefaultTimeout(12000)
  const issues=[]
  page.on('pageerror',err=>issues.push(err.message))
  return {
   open:async url=>{await page.goto(url);await page.waitForSelector('#chart [data-id]')},
   click:sel=>page.locator(sel).click({force:sel.endsWith(".target")}),
   fill:(sel,val)=>page.locator(sel).fill(val),
   snapshot:async path=>{
    if(issues.length)throw Error(issues.join('\n'))
    await page.evaluate(()=>document.fonts.ready.then(()=>true))
    await page.screenshot({path,fullPage:true})
    return page.evaluate(inspect)
   },
   download:async path=>{
    const [file]=await Promise.all([page.waitForEvent('download'),page.locator('#export').click()])
    await file.saveAs(path)
   },
   save,finish:()=>context.close()
  }
 })
 console.log('新报告',setup.dir)
 audit(setup.dir,'',true)
}finally{await browser.close()}
