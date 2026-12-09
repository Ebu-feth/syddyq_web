import { useEffect, useRef, useState, useCallback } from 'react'
import { PRODUCTS, TEXT, INSTAGRAM, CURRENCY, PHONE, WHATSAPP, WA_MESSAGE } from './config.js'

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

function getLang() {
  try {
    const s = localStorage.getItem('lang')
    if (s === 'tm' || s === 'ru') return s
  } catch (e) {}
  return /^ru/i.test(navigator.language || '') ? 'ru' : 'tm'
}

const UA = typeof navigator !== 'undefined' ? navigator.userAgent : ''
const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|TikTok|Bytedance|trill/i.test(UA)
const IS_ANDROID = /Android/i.test(UA)

/* ---------- icons ---------- */
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
  </svg>
)
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
)
const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
)

/* ---------- in-app browser banner ---------- */
function ChromeBanner({ t }) {
  const [hide, setHide] = useState(false)
  const [copied, setCopied] = useState(false)
  if (!IN_APP || hide) return null
  const intent = `intent://${location.host}${location.pathname}${location.search}#Intent;scheme=https;package=com.android.chrome;end`
  const copy = async () => {
    try { await navigator.clipboard.writeText(location.href); setCopied(true) } catch (e) {}
  }
  return (
    <div className="chrome">
      <button className="chrome-x" onClick={() => setHide(true)} aria-label="close">×</button>
      <p className="chrome-t">{t.chromeTitle}</p>
      <div className="chrome-row">
        {IS_ANDROID && <a className="chrome-btn" href={intent}>{t.chromeBtn}</a>}
        <button className="chrome-btn ghost" onClick={copy}>{copied ? t.copied : t.copy}</button>
      </div>
      <p className="chrome-h">{t.chromeHelp}</p>
    </div>
  )
}

/* ---------- glass card ---------- */
function Card({ product, t, lang, onClose }) {
  const [view, setView] = useState('front')
  const [size, setSize] = useState(null)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])

  const price = product.price > 0 ? `${fmt(product.price)}` : null
  const msg = `${WA_MESSAGE[lang]} (${product.color[lang]}${size ? ', ' + t.size + ': ' + size : ''})`
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`

  return (
    <div className="overlay" onClick={onClose}>
      <div className="card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="card-x" onClick={onClose} aria-label={t.close}>×</button>

        <div className="photo" onClick={() => setView(view === 'front' ? 'back' : 'front')}>
          <img className={view === 'front' ? 'on' : ''} src={`/img/${product.id}_front.webp`} alt="" draggable="false" />
          <img className={view === 'back' ? 'on' : ''} src={`/img/${product.id}_back.webp`} alt="" draggable="false" />
        </div>
        <div className="tabs">
          <button className={view === 'front' ? 'on' : ''} onClick={() => setView('front')}>{t.front}</button>
          <button className={view === 'back' ? 'on' : ''} onClick={() => setView('back')}>{t.back}</button>
        </div>

        <div className="info">
          <div className="line">{product.line[lang]}</div>
          <div className="price">
            {price ? (<>{price}<small>{CURRENCY}</small></>) : t.soon}
          </div>
          <div className="sizes" role="group" aria-label={t.size}>
            {product.sizes.map((s) => (
              <button key={s} className={size === s ? 'on' : ''} onClick={() => setSize(size === s ? null : s)}>{s}</button>
            ))}
          </div>
        </div>

        <div className="contact">
          <a className="cbtn ig" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /><span>Instagram</span>
          </a>
          <a className="cbtn wa" href={wa} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /><span>WhatsApp</span>
          </a>
          <a className="cbtn tel" href={`tel:${PHONE}`}>
            <PhoneIcon /><span>{t.call}</span>
          </a>
        </div>
      </div>
    </div>
  )
}

/* ---------- swing physics (damped spring around the hook) ---------- */
const K = 34      // stiffness  -> ~1.1 s period
const C = 2.1     // damping    -> several visible swings
const MAX = 16    // max degrees

function useSwing(count) {
  const els = useRef([])
  const st = useRef(Array.from({ length: count }, () => ({ a: 0, v: 0 })))
  const raf = useRef(0)
  const last = useRef(0)

  const loop = useCallback((now) => {
    const dt = Math.min(0.032, (now - last.current) / 1000 || 0.016)
    last.current = now
    let moving = false
    st.current.forEach((s, i) => {
      const acc = -K * s.a - C * s.v
      s.v += acc * dt
      s.a += s.v * dt
      if (s.a > MAX) { s.a = MAX; s.v *= -0.3 }
      if (s.a < -MAX) { s.a = -MAX; s.v *= -0.3 }
      if (Math.abs(s.a) < 0.015 && Math.abs(s.v) < 0.05) { s.a = 0; s.v = 0 }
      else moving = true
      const el = els.current[i]
      if (el) el.style.transform = `rotate(${s.a.toFixed(3)}deg)`
    })
    raf.current = moving ? requestAnimationFrame(loop) : 0
  }, [])

  const kick = useCallback((i, dv) => {
    const s = st.current[i]
    if (!s) return
    s.v += dv
    if (!raf.current) { last.current = performance.now(); raf.current = requestAnimationFrame(loop) }
  }, [loop])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])
  return { els, kick }
}

/* ---------- app ---------- */
export default function App() {
  const [lang, setLang] = useState(getLang)
  const [active, setActive] = useState(-1)
  const [open, setOpen] = useState(null)
  const scroller = useRef(null)
  const lastScroll = useRef(0)
  const { els, kick } = useSwing(PRODUCTS.length)
  const t = TEXT[lang]

  const changeLang = (l) => {
    setLang(l)
    try { localStorage.setItem('lang', l) } catch (e) {}
    document.documentElement.lang = l === 'ru' ? 'ru' : 'tk'
  }

  const scrollable = () => {
    const el = scroller.current
    return !!el && el.scrollWidth > el.clientWidth + 4
  }

  const onScroll = useCallback(() => {
    const el = scroller.current
    if (!el || !scrollable()) return
    const c = el.scrollLeft + el.clientWidth / 2
    let best = 0, d = Infinity
    Array.from(el.children).forEach((n, i) => {
      const dd = Math.abs(n.offsetLeft + n.offsetWidth / 2 - c)
      if (dd < d) { d = dd; best = i }
    })
    setActive(best)
    // the rail moves, the jackets lag behind
    const dx = el.scrollLeft - lastScroll.current
    lastScroll.current = el.scrollLeft
    if (Math.abs(dx) > 0.5) PRODUCTS.forEach((_, i) => kick(i, -dx * 0.9))
  }, [kick])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    if (scrollable()) {
      const mid = el.children[1]
      el.scrollLeft = mid.offsetLeft + mid.offsetWidth / 2 - el.clientWidth / 2
      lastScroll.current = el.scrollLeft
      setActive(1)
    }
    // hung up just now: a little settle swing
    const tm = setTimeout(() => PRODUCTS.forEach((_, i) => kick(i, (i % 2 ? 1 : -1) * 38)), 350)
    let raf
    const h = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(onScroll) }
    el.addEventListener('scroll', h, { passive: true })
    window.addEventListener('resize', h)
    return () => { clearTimeout(tm); el.removeEventListener('scroll', h); window.removeEventListener('resize', h) }
  }, [onScroll, kick])

  const push = (e, i, amp) => {
    const r = e.currentTarget.getBoundingClientRect()
    const dir = e.clientX < r.left + r.width / 2 ? -1 : 1
    kick(i, dir * amp)
  }

  const openCard = (e, p, i) => {
    push(e, i, 70)
    setTimeout(() => setOpen(p.id), 240)
  }

  const product = PRODUCTS.find((p) => p.id === open)

  return (
    <div className="page">
      <ChromeBanner t={t} />
      <header className="top">
        <img className="logo" src="/img/logo.webp" alt="SYDDYQ.TM" />
        <div className="lang">
          <button className={lang === 'tm' ? 'on' : ''} onClick={() => changeLang('tm')}>TM</button>
          <button className={lang === 'ru' ? 'on' : ''} onClick={() => changeLang('ru')}>RU</button>
        </div>
      </header>

      <main className={'stage' + (open ? ' blurred' : '')}>
        <div className="rail">
          <div className="track" ref={scroller}>
            {PRODUCTS.map((p, i) => (
              <button
                key={p.id}
                className={'item' + (active === i ? ' front' : '')}
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'mouse') return
                  if (!scrollable()) setActive(i)
                  push(e, i, 55)
                }}
                onPointerMove={(e) => {
                  if (e.pointerType !== 'mouse') return
                  kick(i, Math.max(-9, Math.min(9, -e.movementX * 0.35)))
                }}
                onPointerLeave={(e) => e.pointerType === 'mouse' && !scrollable() && setActive(-1)}
                onClick={(e) => openCard(e, p, i)}
                aria-label={p.id}
              >
                <span className="frame">
                  <span className="floor" />
                  <span className="swing" ref={(n) => (els.current[i] = n)}>
                    <img className="side" src={`/img/${p.id}_side.webp`} alt="" draggable="false" />
                    <img className="fr" src={`/img/${p.id}_front.webp`} alt="" draggable="false" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </main>

      {product && <Card key={product.id} product={product} t={t} lang={lang} onClose={() => setOpen(null)} />}
    </div>
  )
}
