// Basic interactivity: calculator, form validation, and WhatsApp deeplink
function $(sel, ctx=document){return ctx.querySelector(sel)}
function $all(sel, ctx=document){return Array.from(ctx.querySelectorAll(sel))}

// Price Calculator
function priceCalculator(){
  const type = $('#siteType').value
  const pages = parseInt($('#pages').value || 1, 10)
  const cms = $('#cms').checked
  const multi = $('#multi').checked
  const seo = $('#seo').checked
  const integrations = $all('input[name="integration"]:checked').length
  const express = $('#express').checked

  let base = 1200
  let mult = 1.0
  if(type==='corporativo') mult = 1.4
  if(type==='ecommerce')  mult = 1.8
  if(type==='app')        mult = 2.2

  let price = base * mult
  if(pages>1) price += (pages-1)*120
  if(cms)     price *= 1.15
  if(multi)   price *= 1.10
  if(seo)     price *= 1.12
  price += integrations * 150
  if(express) price *= 1.20

  // Output a min-max
  const min = Math.round(price * 0.9)
  const max = Math.round(price * 1.25)

  $('#calcOut').innerHTML = `$${min.toLocaleString()} - $${max.toLocaleString()} USD`
  $('#calcBreak').innerText = `Tipo: ${type}, Páginas: ${pages}, CMS: ${cms}, Multi: ${multi}, SEO: ${seo}, Integraciones: ${integrations}, Exprés: ${express}`
}
$all('.calculator input, .calculator select').forEach(el=>el.addEventListener('input', priceCalculator))
document.addEventListener('DOMContentLoaded', priceCalculator)

// Contact Form (front-end only demo)
$('#contactForm')?.addEventListener('submit', (e)=>{
  e.preventDefault()
  const data = Object.fromEntries(new FormData(e.target).entries())
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || '')
  if(!data.name || !hasEmail || !data.message){
    alert('Por favor completa Nombre, Email válido y Mensaje.')
    return
  }
  // Normally here we'd POST to /api/contact
  alert('¡Gracias! Hemos recibido tu solicitud. Te contactaremos pronto.')
  e.target.reset()
})

// WhatsApp deeplink auto-fill from calculator
$('#whatsappCalc')?.addEventListener('click', ()=>{
  const text = encodeURIComponent(`Hola, quiero cotizar un sitio.\n${$('#calcBreak').innerText}\nRango estimado: ${$('#calcOut').innerText}`)
  const phone = (document.body.dataset.whatsapp || '').replace(/\D/g,'')
  if(!phone){ alert('WhatsApp no configurado.'); return }
  window.open(`https://wa.me/${phone}?text=${text}`,'_blank')
})
