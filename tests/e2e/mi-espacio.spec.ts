import { test, expect } from '@playwright/test'
// Puerta QA Mi espacio: identidad madre + scroll cada tarjeta.
// BASE_URL=https://quantum-holistic.com npx playwright test tests/e2e/mi-espacio.spec.ts
for (const vp of [{name:'iphone',width:393,height:852},{name:'escritorio',width:1280,height:900}]) {
 test(`mi espacio ${vp.name}: madre, scroll, noche, idioma`, async ({page})=>{
  await page.setViewportSize(vp)
  const errores:string[]=[]; page.on('console',m=>m.type()==='error'&&errores.push(m.text()))
  await page.goto('/mi-espacio/')
  await expect(page.getByText('solo por invitación')).toBeVisible()
  await expect(page.locator('.qh-nav-scroll')).toBeVisible()
  await expect(page.getByRole('button',{name:/Modo noche/})).toBeVisible()
  await expect(page.getByRole('button',{name:'English'})).toBeVisible()
  const tarjetas=page.locator('.me-scroll'); expect(await tarjetas.count()).toBeGreaterThanOrEqual(7)
  for(let i=0;i<await tarjetas.count();i++){ await tarjetas.nth(i).scrollIntoViewIfNeeded(); await expect(tarjetas.nth(i)).toHaveClass(/me-visible/) }
  await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(400)
  await page.locator('.me-foto').scrollIntoViewIfNeeded(); await expect(page.locator('.me-foto')).toHaveClass(/me-visible/)
  await page.getByRole('button',{name:/Modo noche/}).click(); await expect(page.locator('.qh[data-modo="noche"]')).toBeVisible()
  await page.getByRole('button',{name:'English'}).click(); await expect(page.getByText('by invitation only')).toBeVisible()
  await page.screenshot({path:`test-results/mi-espacio-${vp.name}.png`,fullPage:true})
  expect(errores).toEqual([])
 })
}
