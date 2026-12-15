import puppeteer from 'puppeteer-core'
const url = process.argv[2]
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH, headless: 'new',
  args: ['--no-sandbox','--disable-dev-shm-usage','--hide-scrollbars'],
})
for (const v of [{n:'desktop',w:1440,h:1400},{n:'mobile',w:390,h:900}]) {
  const p = await browser.newPage()
  await p.setViewport({width:v.w,height:v.h,deviceScaleFactor:1})
  await p.goto(url,{waitUntil:'networkidle0',timeout:60000})
  await p.evaluate(()=>document.fonts.ready)
  await new Promise(r=>setTimeout(r,1200))
  const info = await p.evaluate(()=>{
    const d=document.documentElement
    const tabelas=[...document.querySelectorAll('table')].map(t=>{
      const wrap=t.parentElement
      return {
        topo: Math.round(t.getBoundingClientRect().top + window.scrollY),
        tabelaW: Math.round(t.scrollWidth),
        wrapperW: Math.round(wrap.clientWidth),
        wrapperRolaSozinho: wrap.scrollWidth > wrap.clientWidth,
        linhas: t.querySelectorAll('tbody tr').length,
      }
    })
    return { pageScrollWidth:d.scrollWidth, pageClientWidth:d.clientWidth, tabelas }
  })
  console.log(v.n, JSON.stringify(info,null,1))
  await p.close()
}
await browser.close()
