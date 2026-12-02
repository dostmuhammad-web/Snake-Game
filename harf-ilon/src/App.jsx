import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const AR_LETTERS = [
  { id: 'alif', ar: 'ا', say: 'أَلِف', phon: 'Alif', name: 'Alif' },
  { id: 'ba', ar: 'ب', say: 'بَاء', phon: 'Baa', name: 'Ba' },
  { id: 'ta', ar: 'ت', say: 'تَاء', phon: 'Taa', name: 'Ta' },
  { id: 'tha', ar: 'ث', say: 'ثَاء', phon: 'Thaa', name: 'Tha' },
  { id: 'jim', ar: 'ج', say: 'جِيم', phon: 'Jeem', name: 'Jim' },
  { id: 'ha', ar: 'ح', say: 'حَاء', phon: 'Haa', name: 'Ha' },
  { id: 'kha', ar: 'خ', say: 'خَاء', phon: 'Khaa', name: 'Kha' },
  { id: 'dal', ar: 'د', say: 'دَال', phon: 'Daal', name: 'Dal' },
  { id: 'dhal', ar: 'ذ', say: 'ذَال', phon: 'Dhaal', name: 'Dhal' },
  { id: 'ra', ar: 'ر', say: 'رَاء', phon: 'Raa', name: 'Ra' },
  { id: 'zay', ar: 'ز', say: 'زَاي', phon: 'Zay', name: 'Zay' },
  { id: 'sin', ar: 'س', say: 'سِين', phon: 'Seen', name: 'Sin' },
  { id: 'shin', ar: 'ش', say: 'شِين', phon: 'Sheen', name: 'Shin' },
  { id: 'sad', ar: 'ص', say: 'صَاد', phon: 'Saad', name: 'Sad' },
  { id: 'dad', ar: 'ض', say: 'ضَاد', phon: 'Daad', name: 'Dad' },
  { id: 'ta2', ar: 'ط', say: 'طَاء', phon: 'Taa', name: 'To' },
  { id: 'za', ar: 'ظ', say: 'ظَاء', phon: 'Zaa', name: 'Zo' },
  { id: 'ayn', ar: 'ع', say: 'عَيْن', phon: 'Ayn', name: 'Ayn' },
  { id: 'ghayn', ar: 'غ', say: 'غَيْن', phon: 'Ghayn', name: 'Ghayn' },
  { id: 'fa', ar: 'ف', say: 'فَاء', phon: 'Faa', name: 'Fa' },
  { id: 'qaf', ar: 'ق', say: 'قَاف', phon: 'Qaaf', name: 'Qaf' },
  { id: 'kaf', ar: 'ك', say: 'كَاف', phon: 'Kaaf', name: 'Kaf' },
  { id: 'lam', ar: 'ل', say: 'لَام', phon: 'Laam', name: 'Lam' },
  { id: 'mim', ar: 'م', say: 'مِيم', phon: 'Meem', name: 'Mim' },
  { id: 'nun', ar: 'ن', say: 'نُون', phon: 'Noon', name: 'Nun' },
  { id: 'ha2', ar: 'ه', say: 'هَاء', phon: 'Haa', name: 'Ha' },
  { id: 'waw', ar: 'و', say: 'وَاو', phon: 'Waw', name: 'Waw' },
  { id: 'ya', ar: 'ي', say: 'يَاء', phon: 'Yaa', name: 'Ya' },
]

const AR_WORDS = [
  { id: 'salam', ar: 'سلام', say: 'سَلَام', phon: 'Salaam', name: 'Salom' },
  { id: 'kitab', ar: 'كتاب', say: 'كِتَاب', phon: 'Kitaab', name: 'Kitob' },
  { id: 'qalam', ar: 'قلم', say: 'قَلَم', phon: 'Qalam', name: 'Qalam' },
  { id: 'bayt', ar: 'بيت', say: 'بَيْت', phon: 'Bayt', name: 'Uy' },
  { id: 'shams', ar: 'شمس', say: 'شَمْس', phon: 'Shams', name: 'Quyosh' },
  { id: 'qamar', ar: 'قمر', say: 'قَمَر', phon: 'Qamar', name: 'Oy' },
  { id: 'maa', ar: 'ماء', say: 'مَاء', phon: 'Maa', name: 'Suv' },
  { id: 'ward', ar: 'ورد', say: 'وَرْد', phon: 'Ward', name: 'Gul' },
]

const SKINS = [
  { id: 'emerald', name: 'Zumrad', color: '#34d399', cost: 0 },
  { id: 'gold', name: 'Oltin', color: '#fbbf24', cost: 30 },
  { id: 'ruby', name: 'Yoqut', color: '#fb7185', cost: 60 },
  { id: 'sky', name: 'Osmon', color: '#38bdf8', cost: 90 },
  { id: 'violet', name: 'Binafsha', color: '#a78bfa', cost: 120 },
  { id: 'lime', name: 'Laym', color: '#a3e635', cost: 150 },
]

const HEADS = [
  { id: 'classic', name: 'Klassik', cost: 0 },
  { id: 'crown', name: 'Toj', cost: 50 },
  { id: 'star', name: 'Yulduz', cost: 80 },
  { id: 'diamond', name: 'Olmos', cost: 120 },
]

const STORAGE_KEY = 'harf-ilon-save-v1'

const DEFAULT_SAVE = {
  coins: 0,
  ownedSkins: ['emerald'],
  ownedHeads: ['classic'],
  selectedSkin: 'emerald',
  selectedHead: 'classic',
  theme: 'night',
  volume: 0.8,
  voiceURI: '',
  showWords: true,
  botCount: 3,
}

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SAVE
    const parsed = JSON.parse(raw)
    return { ...DEFAULT_SAVE, ...parsed }
  } catch {
    return DEFAULT_SAVE
  }
}

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }
function rand(min, max) { return Math.random() * (max - min) + min }
function dist(a, b) { const dx = a.x - b.x; const dy = a.y - b.y; return Math.hypot(dx, dy) }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)] }

function makeSnake({ x, y, color, name, isPlayer = false, length = 12 }) {
  const segments = []
  for (let i = 0; i < length; i++) segments.push({ x: x - i * 8, y })
  return {
    id: Math.random().toString(36).slice(2),
    name,
    isPlayer,
    color,
    segments,
    dir: { x: 1, y: 0 },
    target: { x: x + 100, y },
    speed: isPlayer ? 4.6 : rand(2.4, 3.1),
    radius: 12,
    score: 0,
    alive: true,
    turnTimer: rand(30, 120),
  }
}

function spawnFood(canvasW, canvasH, showWords) {
  const useWord = showWords && Math.random() < 0.22
  const item = useWord ? pick(AR_WORDS) : pick(AR_LETTERS)
  return {
    id: Math.random().toString(36).slice(2),
    x: rand(40, canvasW - 40),
    y: rand(40, canvasH - 40),
    r: useWord ? 28 : 22,
    item,
    type: useWord ? 'word' : 'letter',
    hue: rand(0, 360),
  }
}

let cachedVoices = []
let speakTimer = null
function refreshVoices() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  cachedVoices = window.speechSynthesis.getVoices() || []
}
if (typeof window !== 'undefined' && window.speechSynthesis) {
  refreshVoices()
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices)
}

function speak(text, volume, fallbackText, voiceURI) {
  if (!volume || volume <= 0) return
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  const synth = window.speechSynthesis
  if (synth.paused) synth.resume()
  refreshVoices()
  const voices = cachedVoices.length ? cachedVoices : synth.getVoices()
  const arVoice =
    voices.find((v) => /^ar([-_]|$)/i.test(v.lang)) ||
    voices.find((v) => /arabic|العربية/i.test(v.name))
  const chosen = (voiceURI && voices.find((v) => v.voiceURI === voiceURI)) || arVoice
  const useArabic = !!chosen && /^ar([-_]|$)/i.test(chosen.lang)
  const utter = new SpeechSynthesisUtterance(useArabic ? text : (fallbackText || text))
  utter.lang = useArabic ? chosen.lang : 'en-US'
  utter.rate = 0.85
  utter.pitch = 1
  utter.volume = clamp(volume, 0, 1)
  if (chosen) utter.voice = chosen
  synth.cancel()
  clearTimeout(speakTimer)
  speakTimer = setTimeout(() => {
    try { synth.speak(utter) } catch { /* ignore */ }
  }, 60)
}

function drawHead(ctx, head, x, y, angle, radius, color, theme) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(0, 0, radius + 1, 0, Math.PI * 2)
  ctx.fill()

  // eyes
  ctx.fillStyle = theme === 'night' ? '#fff' : '#1f2937'
  ctx.beginPath(); ctx.arc(4, -4, 2.2, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.arc(4, 4, 2.2, 0, Math.PI * 2); ctx.fill()
  ctx.fillStyle = '#111827'
  ctx.beginPath(); ctx.arc(5, -4, 1.1, 0, Math.PI * 2); ctx.fill()
  ctx.beginPath(); ctx.arc(5, 4, 1.1, 0, Math.PI * 2); ctx.fill()

  if (head === 'crown') {
    ctx.fillStyle = '#fbbf24'
    ctx.beginPath()
    ctx.moveTo(-2, -10)
    ctx.lineTo(2, -16)
    ctx.lineTo(6, -10)
    ctx.lineTo(10, -15)
    ctx.lineTo(12, -7)
    ctx.lineTo(-4, -7)
    ctx.closePath()
    ctx.fill()
  } else if (head === 'star') {
    ctx.fillStyle = '#fde68a'
    ctx.beginPath()
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5 - Math.PI / 2
      const r1 = 7, r2 = 3
      ctx.lineTo(Math.cos(a) * r1 - 2, Math.sin(a) * r1 - 11)
      const a2 = a + Math.PI / 5
      ctx.lineTo(Math.cos(a2) * r2 - 2, Math.sin(a2) * r2 - 11)
    }
    ctx.closePath(); ctx.fill()
  } else if (head === 'diamond') {
    ctx.fillStyle = '#67e8f9'
    ctx.beginPath()
    ctx.moveTo(2, -16)
    ctx.lineTo(8, -11)
    ctx.lineTo(2, -5)
    ctx.lineTo(-4, -11)
    ctx.closePath()
    ctx.fill()
  }
  ctx.restore()
}

export default function App() {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const rafRef = useRef(0)
  const mouseRef = useRef({ x: 400, y: 300, active: false, lastMove: 0 })
  const gameRef = useRef(null)
  const initialSave = useMemo(() => loadSave(), [])
  const saveRef = useRef(initialSave)

  const [save, setSave] = useState(initialSave)
  const [hud, setHud] = useState({ score: 0, coins: initialSave.coins, length: 12, eaten: 0, words: 0 })
  const [paused, setPaused] = useState(false)
  const [voices, setVoices] = useState([])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [panel, setPanel] = useState('settings')
  const [toast, setToast] = useState('Sichqonchani harakatlantiring — ilon sizga ergashadi')

  useEffect(() => { saveRef.current = save; localStorage.setItem(STORAGE_KEY, JSON.stringify(save)) }, [save])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2200); return () => clearTimeout(t) }, [toast])
  useEffect(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    const load = () => setVoices(window.speechSynthesis.getVoices() || [])
    load()
    window.speechSynthesis.addEventListener?.('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', load)
  }, [])

  // Unlock speech synthesis on the first user gesture (required by browsers).
  useEffect(() => {
    const unlock = () => {
      if (typeof window === 'undefined' || !window.speechSynthesis) return
      refreshVoices()
      const u = new SpeechSynthesisUtterance(' ')
      u.volume = 0
      window.speechSynthesis.speak(u)
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
    window.addEventListener('pointerdown', unlock)
    window.addEventListener('keydown', unlock)
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (gameRef.current) {
        gameRef.current.w = w
        gameRef.current.h = h
        const allSnakes = [gameRef.current.player, ...gameRef.current.bots]
        for (const sn of allSnakes) {
          for (const seg of sn.segments) {
            seg.x = clamp(seg.x, 20, w - 20)
            seg.y = clamp(seg.y, 20, h - 20)
          }
        }
        for (const f of gameRef.current.foods) {
          f.x = clamp(f.x, 30, w - 30)
          f.y = clamp(f.y, 30, h - 30)
        }
      }
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    const s = saveRef.current
    const w = wrap.clientWidth
    const h = wrap.clientHeight
    const playerSkin = SKINS.find(k => k.id === s.selectedSkin) || SKINS[0]
    const player = makeSnake({ x: w * 0.45, y: h * 0.5, color: playerSkin.color, name: 'Siz', isPlayer: true, length: 14 })
    const bots = []
    const botColors = ['#f472b6', '#60a5fa', '#f97316', '#c084fc', '#22d3ee']
    for (let i = 0; i < clamp(s.botCount, 0, 5); i++) {
      bots.push(makeSnake({
        x: rand(80, w - 80), y: rand(80, h - 80),
        color: botColors[i % botColors.length],
        name: `Bot ${i + 1}`,
        length: Math.floor(rand(10, 18)),
      }))
    }
    const foods = Array.from({ length: 14 }, () => spawnFood(w, h, s.showWords))
    gameRef.current = { w, h, player, bots, foods, eaten: 0, words: 0, particles: [] }

    const updatePointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = clientX - rect.left
      mouseRef.current.y = clientY - rect.top
      mouseRef.current.active = true
      mouseRef.current.lastMove = Date.now()
    }
    const onMove = (e) => updatePointer(e.clientX, e.clientY)
    const onTouch = (e) => {
      if (e.touches[0]) {
        e.preventDefault()
        updatePointer(e.touches[0].clientX, e.touches[0].clientY)
      }
    }
    const onLeave = () => { mouseRef.current.active = false }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('touchmove', onTouch, { passive: false })
    window.addEventListener('touchstart', onTouch, { passive: false })
    canvas.addEventListener('mouseleave', onLeave)

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('touchmove', onTouch)
      window.removeEventListener('touchstart', onTouch)
      canvas.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const step = () => {
      const g = gameRef.current
      const s = saveRef.current
      if (!g) { rafRef.current = requestAnimationFrame(step); return }
      if (!paused) {
        updateGame(g, s, mouseRef.current, (earned, item, type) => {
          setSave(prev => ({ ...prev, coins: prev.coins + earned }))
          setHud(prev => ({ ...prev, coins: prev.coins + earned, score: prev.score + earned, eaten: prev.eaten + 1, words: prev.words + (type === 'word' ? 1 : 0), length: g.player.segments.length }))
          setToast(type === 'word' ? `+${earned} tanga! So'z: ${item.name}` : `+${earned} tanga! Harf: ${item.name}`)
          speak(item.say || item.ar, s.volume, item.phon || item.name, s.voiceURI)
        })
      }
      drawGame(ctx, g, s)
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [paused])

  const updateSetting = (patch) => setSave(prev => ({ ...prev, ...patch }))

  const buySkin = (skin) => {
    setSave(prev => {
      if (prev.ownedSkins.includes(skin.id)) return { ...prev, selectedSkin: skin.id }
      if (prev.coins < skin.cost) { setToast('Tangalar yetarli emas'); return prev }
      setToast(`${skin.name} sotib olindi!`)
      return { ...prev, coins: prev.coins - skin.cost, ownedSkins: [...prev.ownedSkins, skin.id], selectedSkin: skin.id }
    })
  }
  const buyHead = (head) => {
    setSave(prev => {
      if (prev.ownedHeads.includes(head.id)) return { ...prev, selectedHead: head.id }
      if (prev.coins < head.cost) { setToast('Tangalar yetarli emas'); return prev }
      setToast(`${head.name} sotib olindi!`)
      return { ...prev, coins: prev.coins - head.cost, ownedHeads: [...prev.ownedHeads, head.id], selectedHead: head.id }
    })
  }

  useEffect(() => {
    const g = gameRef.current
    if (!g) return
    const skin = SKINS.find(k => k.id === save.selectedSkin) || SKINS[0]
    g.player.color = skin.color
    // sync bot count
    const want = clamp(save.botCount, 0, 5)
    const botColors = ['#f472b6', '#60a5fa', '#f97316', '#c084fc', '#22d3ee']
    while (g.bots.length < want) {
      const i = g.bots.length
      g.bots.push(makeSnake({ x: rand(80, g.w - 80), y: rand(80, g.h - 80), color: botColors[i % botColors.length], name: `Bot ${i + 1}`, length: Math.floor(rand(10, 16)) }))
    }
    if (g.bots.length > want) g.bots.length = want
  }, [save.selectedSkin, save.botCount])

  const resetGame = () => {
    const g = gameRef.current; if (!g) return
    const skin = SKINS.find(k => k.id === saveRef.current.selectedSkin) || SKINS[0]
    g.player = makeSnake({ x: g.w * 0.45, y: g.h * 0.5, color: skin.color, name: 'Siz', isPlayer: true, length: 14 })
    g.eaten = 0; g.words = 0; g.particles = []
    setHud(h => ({ ...h, score: 0, eaten: 0, words: 0, length: 14 }))
    setToast('O\'yin qayta boshlandi')
  }

  const theme = save.theme
  return (
    <div className={`app ${theme}`}>
      <header className="topbar">
        <div className="brand">
          <span className="brand-icon">🐍</span>
          <div>
            <div className="brand-title">Harf Ilon</div>
            <div className="brand-sub">Arab harflarini o'ynab o'rganing</div>
          </div>
        </div>
        <div className="stats">
          <div className="stat"><span className="stat-label">Tanga</span><span className="stat-val">🪙 {save.coins}</span></div>
          <div className="stat"><span className="stat-label">Ball</span><span className="stat-val">⭐ {hud.score}</span></div>
          <div className="stat"><span className="stat-label">Uzunlik</span><span className="stat-val">📏 {hud.length}</span></div>
          <div className="stat"><span className="stat-label">Yeyilgan</span><span className="stat-val">🔤 {hud.eaten}</span></div>
        </div>
        <div className="top-actions">
          <button className="btn" onClick={() => setPaused(p => !p)}>{paused ? 'Davom et' : 'Pauza'}</button>
          <button className="btn ghost" onClick={resetGame}>Qayta</button>
          <button className="btn ghost" onClick={() => setSidebarOpen(o => !o)}>{sidebarOpen ? '⛶ Keng' : '↩ Panel'}</button>
        </div>
      </header>

      <div className={`main ${sidebarOpen ? '' : 'wide'}`}>
        <div className="game-wrap" ref={wrapRef}>
          <canvas ref={canvasRef} className="game-canvas" />
          {toast && <div className="toast">{toast}</div>}
          <div className="hint">Sichqoncha bilan boshqaring • Harfni yeng — eshitasiz</div>
        </div>

        {sidebarOpen && <aside className="side">
          <div className="tabs">
            <button className={panel === 'settings' ? 'tab active' : 'tab'} onClick={() => setPanel('settings')}>Nastroyka</button>
            <button className={panel === 'shop' ? 'tab active' : 'tab'} onClick={() => setPanel('shop')}>Do'kon</button>
            <button className={panel === 'info' ? 'tab active' : 'tab'} onClick={() => setPanel('info')}>Ma'lumot</button>
          </div>

          {panel === 'settings' && (
            <div className="panel">
              <label className="field">
                <span>Rejim</span>
                <div className="row">
                  <button className={`chip ${save.theme === 'night' ? 'active' : ''}`} onClick={() => updateSetting({ theme: 'night' })}>🌙 Tun</button>
                  <button className={`chip ${save.theme === 'day' ? 'active' : ''}`} onClick={() => updateSetting({ theme: 'day' })}>☀️ Kun</button>
                </div>
              </label>
              <label className="field">
                <span>Ovoz: {Math.round(save.volume * 100)}%</span>
                <input type="range" min="0" max="1" step="0.05" value={save.volume} onChange={e => updateSetting({ volume: Number(e.target.value) })} />
              </label>
              <label className="field">
                <span>Ovoz tanlash</span>
                <select value={save.voiceURI} onChange={e => updateSetting({ voiceURI: e.target.value })}>
                  <option value="">Avtomatik (arabcha bo'lsa)</option>
                  {voices.map(v => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.name} — {v.lang}
                    </option>
                  ))}
                </select>
              </label>
              <button className="btn ghost test-voice" onClick={() => speak('أَلِف', save.volume || 0.8, 'Alif', save.voiceURI)}>
                🔈 Ovozni sinash (Alif)
              </button>
              <label className="field">
                <span>Bot ilonlar: {save.botCount}</span>
                <input type="range" min="0" max="5" step="1" value={save.botCount} onChange={e => updateSetting({ botCount: Number(e.target.value) })} />
              </label>
              <label className="field row between">
                <span>So'zlar ham chiqsin</span>
                <input type="checkbox" checked={save.showWords} onChange={e => updateSetting({ showWords: e.target.checked })} />
              </label>
              <div className="field">
                <span>Ilon rangi</span>
                <div className="swatches">
                  {SKINS.filter(s => save.ownedSkins.includes(s.id)).map(s => (
                    <button key={s.id} className={`swatch ${save.selectedSkin === s.id ? 'active' : ''}`} style={{ background: s.color }} onClick={() => updateSetting({ selectedSkin: s.id })} title={s.name} />
                  ))}
                </div>
              </div>
              <div className="field">
                <span>Bosh ko'rinishi</span>
                <div className="row wrap">
                  {HEADS.filter(h => save.ownedHeads.includes(h.id)).map(h => (
                    <button key={h.id} className={`chip ${save.selectedHead === h.id ? 'active' : ''}`} onClick={() => updateSetting({ selectedHead: h.id })}>{h.name}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {panel === 'shop' && (
            <div className="panel">
              <div className="shop-balance">🪙 Tangangiz: <b>{save.coins}</b></div>
              <div className="group-title">Ranglar</div>
              <div className="shop-grid">
                {SKINS.map(s => {
                  const owned = save.ownedSkins.includes(s.id)
                  const active = save.selectedSkin === s.id
                  return (
                    <button key={s.id} className={`shop-item ${active ? 'active' : ''}`} onClick={() => buySkin(s)}>
                      <span className="swatch big" style={{ background: s.color }} />
                      <span className="shop-name">{s.name}</span>
                      <span className="shop-cost">{owned ? (active ? 'Tanlangan' : 'Egasi siz') : `🪙 ${s.cost}`}</span>
                    </button>
                  )
                })}
              </div>
              <div className="group-title">Boshlar</div>
              <div className="shop-grid">
                {HEADS.map(h => {
                  const owned = save.ownedHeads.includes(h.id)
                  const active = save.selectedHead === h.id
                  return (
                    <button key={h.id} className={`shop-item ${active ? 'active' : ''}`} onClick={() => buyHead(h)}>
                      <span className="head-icon">{h.id === 'crown' ? '👑' : h.id === 'star' ? '⭐' : h.id === 'diamond' ? '💎' : '🐍'}</span>
                      <span className="shop-name">{h.name}</span>
                      <span className="shop-cost">{owned ? (active ? 'Tanlangan' : 'Egasi siz') : `🪙 ${h.cost}`}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {panel === 'info' && (
            <div className="panel info">
              <p><b>Qanday o'ynaladi?</b></p>
              <ul>
                <li>Sichqonchani harakatlantiring — ilon boshi sizga ergashadi.</li>
                <li>Dumaloq harfni yeb oling: harf arabcha talaffuz qilinadi.</li>
                <li>So'zlarni yeganingizda ham ovoz chiqadi va ko'proq tanga olasiz.</li>
                <li>Boshqa bot ilonlar ham harflarni yeydi, lekin ovoz chiqarmaydi.</li>
                <li>Tangalar bilan do'kondan rang va bosh sotib oling.</li>
              </ul>
              <p className="muted">Har bir harf: +2 tanga. Har bir so'z: +5 tanga. Yeganingiz sari ilon kattalashadi.</p>
            </div>
          )}
        </aside>}
      </div>
    </div>
  )
}

function updateGame(g, s, mouse, onEat) {
  const { w, h, player, bots, foods } = g
  // player follows mouse only while the cursor is moving
  const idle = !mouse.active || Date.now() - (mouse.lastMove || 0) > 140
  if (idle) {
    player.speed = 0
  } else {
    player.speed = 4.8
    steerSnake(player, { x: mouse.x, y: mouse.y }, player.speed, w, h)
  }
  if (player.speed > 0) moveSnake(player)

  // bots AI
  for (const bot of bots) {
    bot.turnTimer -= 1
    const nearest = nearestFood(bot.segments[0], foods)
    if (nearest && Math.random() < 0.98) {
      bot.target = { x: nearest.x, y: nearest.y }
    } else if (bot.turnTimer <= 0) {
      bot.target = { x: rand(40, w - 40), y: rand(40, h - 40) }
      bot.turnTimer = rand(40, 140)
    }
    // avoid walls gently
    const head = bot.segments[0]
    if (head.x < 50) bot.target.x = w * 0.6
    if (head.x > w - 50) bot.target.x = w * 0.4
    if (head.y < 50) bot.target.y = h * 0.6
    if (head.y > h - 50) bot.target.y = h * 0.4
    steerSnake(bot, bot.target, bot.speed, w, h)
    moveSnake(bot)
  }

  // eating
  for (let i = foods.length - 1; i >= 0; i--) {
    const f = foods[i]
    let eatenBy = null
    if (dist(player.segments[0], f) < player.radius + f.r) eatenBy = player
    if (!eatenBy) {
      for (const bot of bots) {
        if (dist(bot.segments[0], f) < bot.radius + f.r) { eatenBy = bot; break }
      }
    }
    if (eatenBy) {
      const gain = f.type === 'word' ? 3 : 2
      growSnake(eatenBy, gain)
      eatenBy.score += (f.type === 'word' ? 5 : 2)
      g.particles.push({ x: f.x, y: f.y, life: 1, color: eatenBy.color, text: f.item.ar })
      foods.splice(i, 1)
      foods.push(spawnFood(w, h, s.showWords))
      if (eatenBy.isPlayer) {
        g.eaten += 1
        if (f.type === 'word') g.words += 1
        onEat(f.type === 'word' ? 5 : 2, f.item, f.type)
      }
    }
  }

  // particles
  for (let i = g.particles.length - 1; i >= 0; i--) {
    g.particles[i].life -= 0.02
    g.particles[i].y -= 0.4
    if (g.particles[i].life <= 0) g.particles.splice(i, 1)
  }
}

function nearestFood(head, foods) {
  let best = null, bd = Infinity
  for (const f of foods) {
    const d = dist(head, f)
    if (d < bd) { bd = d; best = f }
  }
  return best
}

function steerSnake(snake, target, speed, w, h) {
  const head = snake.segments[0]
  let dx = target.x - head.x
  let dy = target.y - head.y
  const d = Math.hypot(dx, dy) || 1
  dx /= d; dy /= d
  // smooth turning
  const turn = 0.2
  snake.dir.x += (dx - snake.dir.x) * turn
  snake.dir.y += (dy - snake.dir.y) * turn
  const dl = Math.hypot(snake.dir.x, snake.dir.y) || 1
  snake.dir.x /= dl; snake.dir.y /= dl
  snake.speed = speed
  // clamp target inside bounds for sanity
  snake.target.x = clamp(target.x, 0, w)
  snake.target.y = clamp(target.y, 0, h)
}

function moveSnake(snake) {
  const head = snake.segments[0]
  const nx = head.x + snake.dir.x * snake.speed
  const ny = head.y + snake.dir.y * snake.speed
  snake.segments.unshift({ x: nx, y: ny })
  snake.segments.pop()
}

function growSnake(snake, amount) {
  const tail = snake.segments[snake.segments.length - 1]
  for (let i = 0; i < amount; i++) snake.segments.push({ ...tail })
}

function drawGame(ctx, g, s) {
  const { w, h } = g
  ctx.clearRect(0, 0, w, h)
  const night = s.theme === 'night'
  // background
  const bg = ctx.createLinearGradient(0, 0, 0, h)
  if (night) { bg.addColorStop(0, '#0b1224'); bg.addColorStop(1, '#151a2f') }
  else { bg.addColorStop(0, '#e8f3ff'); bg.addColorStop(1, '#f7fbff') }
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  // grid
  ctx.strokeStyle = night ? 'rgba(255,255,255,0.04)' : 'rgba(30,41,59,0.06)'
  ctx.lineWidth = 1
  for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke() }
  for (let y = 0; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke() }

  // foods
  for (const f of g.foods) {
    ctx.save()
    ctx.shadowColor = `hsla(${f.hue},90%,60%,0.7)`
    ctx.shadowBlur = 14
    ctx.fillStyle = night ? `hsla(${f.hue},70%,55%,0.95)` : `hsla(${f.hue},75%,52%,0.95)`
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill()
    ctx.shadowBlur = 0
    ctx.fillStyle = '#fff'
    ctx.font = `bold ${f.type === 'word' ? 18 : 22}px "Segoe UI", Arial, sans-serif`
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(f.item.ar, f.x, f.y + 1)
    ctx.restore()
  }

  // bots
  for (const bot of g.bots) drawSnake(ctx, bot, s, false)
  // player
  drawSnake(ctx, g.player, s, true)

  // particles
  for (const p of g.particles) {
    ctx.globalAlpha = clamp(p.life, 0, 1)
    ctx.fillStyle = p.color
    ctx.font = 'bold 20px Arial'
    ctx.textAlign = 'center'
    ctx.fillText(p.text, p.x, p.y)
    ctx.globalAlpha = 1
  }
}

function drawSnake(ctx, snake, s, isPlayer) {
  const segs = snake.segments
  if (!segs.length) return
  const night = s.theme === 'night'
  for (let i = segs.length - 1; i >= 0; i--) {
    const seg = segs[i]
    const t = i / segs.length
    const r = snake.radius * (1 - t * 0.35)
    ctx.beginPath()
    ctx.fillStyle = isPlayer ? snake.color : snake.color
    ctx.globalAlpha = isPlayer ? 0.35 + (1 - t) * 0.65 : 0.25 + (1 - t) * 0.55
    ctx.arc(seg.x, seg.y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  const head = segs[0]
  const neck = segs[3] || segs[1] || head
  const angle = Math.atan2(head.y - neck.y, head.x - neck.x)
  const headStyle = isPlayer ? s.selectedHead : 'classic'
  drawHead(ctx, headStyle, head.x, head.y, angle, snake.radius, snake.color, s.theme)

  // name
  ctx.fillStyle = night ? 'rgba(255,255,255,0.85)' : 'rgba(15,23,42,0.8)'
  ctx.font = '12px "Segoe UI", sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(snake.name, head.x, head.y - snake.radius - 12)
}
