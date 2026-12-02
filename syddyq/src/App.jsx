import { useEffect, useRef, useState, useCallback } from 'react'
import { PRODUCTS, TEXT, INSTAGRAM, CURRENCY } from './config.js'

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

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function ChromeBanner({ t }) {
  const [hide, setHide] = useState(false)
  const [copied, setCopied] = useState(false)
  if (!IN_APP || hide) return null
  const intent = `intent://${location.host}${location.pathname}${location.search}#Intent;scheme=https;package=com.android.chrome;end`
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(location.href)
      setCopied(true)
    } catch (e) {}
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

function Card({ product, t, lang, onClose }) {
  const [view, setView] = useState('front')
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  const price = product.price > 0 ? `${fmt(product.price)} ${CURRENCY}` : t.soon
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
          <div className="price">{price}</div>
          <div className="line">{product.line[lang]}</div>
          <div className="sizes">
            {product.sizes.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
        <a className="ig" href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label={t.order}>
          <InstagramIcon />
        </a>
      </div>
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState(getLang)
  const [active, setActive] = useState(-1)
  const [open, setOpen] = useState(null)
  const scroller = useRef(null)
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

  // phones: the jacket nearest to the center turns to the front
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
  }, [])

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    if (scrollable()) {
      const mid = el.children[1]
      el.scrollLeft = mid.offsetLeft + mid.offsetWidth / 2 - el.clientWidth / 2
      onScroll()
    }
    let raf
    const h = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(onScroll) }
    el.addEventListener('scroll', h, { passive: true })
    window.addEventListener('resize', h)
    return () => { el.removeEventListener('scroll', h); window.removeEventListener('resize', h) }
  }, [onScroll])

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
                onPointerEnter={(e) => e.pointerType === 'mouse' && !scrollable() && setActive(i)}
                onPointerLeave={(e) => e.pointerType === 'mouse' && !scrollable() && setActive(-1)}
                onClick={() => setOpen(p.id)}
                aria-label={p.id}
              >
                <span className="frame">
                  <img className="side" src={`/img/${p.id}_side.webp`} alt="" draggable="false" />
                  <img className="fr" src={`/img/${p.id}_front.webp`} alt="" draggable="false" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </main>

      {product && <Card product={product} t={t} lang={lang} onClose={() => setOpen(null)} />}
    </div>
  )
}
