import { useState } from 'react'
import React, { useEffect } from 'react'
import hamster from './assets/hamster.png'

const App = () => {


  const [coins, setCoins] = useState(0)
  const [energy, setEnergy] = useState(6500)

  useEffect(() => {
    const timer = setInterval(() => {
      setEnergy(e => Math.min(6500, e + 3))
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const handleTap = () => {
    if (energy < 12) return
    setCoins(c => c + 12)
    setEnergy(e => e - 12)
  }
  return (
    <>
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#2C2F35", fontFamily: "sans-serif" }}>

        <div className="flex gap-6 w-full max-w-5xl px-8 py-10">

          <div className="flex flex-col gap-4 w-64 shrink-0">

            <div className="rounded-2xl p-5" style={{ backgroundColor: "#32363CB2", border: "0.5px solid rgba(255,255,255,0.07)" }}>
              <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.45)" }}>Earn per tap</p>
              <p className="text-2xl font-bold" style={{ color: "#f4a634" }}>🪙 +12</p>
            </div>

            <div className="rounded-2xl p-5" style={{ backgroundColor: "#32363CB2", border: "0.5px solid rgba(255,255,255,0.07)" }}>
              <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.45)" }}>Coins to level up</p>
              <p className="text-2xl font-bold text-white">10 M</p>
            </div>

            <div className="rounded-2xl p-5" style={{ backgroundColor: "#32363CB2", border: "0.5px solid rgba(255,255,255,0.07)" }}>
              <p className="text-xs mb-1" style={{ color: "rgba(255,255,255,0.45)" }}>Profit per hour</p>
              <p className="text-2xl font-bold text-green-400">🪙 +636</p>
            </div>

            <div className="rounded-2xl p-5" style={{ backgroundColor: "#32363CB2", border: "0.5px solid rgba(255,255,255,0.07)" }}>
              <p className="text-xs mb-3" style={{ color: "rgba(255,255,255,0.45)" }}>Energy</p>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⚡</span>
                  <span className="text-sm font-semibold text-white">{energy}</span>
                </div>
                <button className="text-xs font-semibold px-3 py-1 rounded-lg" style={{ backgroundColor: "rgba(244,166,52,0.15)", border: "0.5px solid rgba(244,166,52,0.3)", color: "#f4a634" }}>
                  Boost
                </button>
              </div>

            </div>

          </div>

          <div className="flex-1 flex flex-col items-center justify-center gap-7">

            <p className="text-white text-2xl font-bold tracking-wide">Hamster Kombat</p>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-3xl shrink-0" style={{ background: "radial-gradient(circle at 35% 35%, #ffd76e, #f4a634 60%, #c97b1a)", boxShadow: "0 0 20px rgba(244,166,52,0.5)" }}>🪙</div>
              <span className="text-6xl font-extrabold text-white tracking-tighter leading-none">    {coins.toLocaleString()}
              </span>
            </div>

            <div onClick={handleTap} className="w-80 h-80 rounded-full flex items-center justify-center" style={{ backgroundColor: "#32363CB2", border: "1.5px solid rgba(255,255,255,0.08)", boxShadow: "0 0 60px rgba(0,0,0,0.5), inset 0 0 40px rgba(0,0,0,0.3)" }}>
              <div className="w-72 h-72 rounded-full flex items-center justify-center overflow-hidden" style={{ background: "radial-gradient(circle at 45% 38%, #3a3f48, #2C2F35 70%)", border: "1px solid rgba(255,255,255,0.05)" }}>
                <img src={hamster} alt="Hamster" className="w-60 h-60 object-contain" style={{ filter: "drop-shadow(0 4px 24px rgba(0,0,0,0.5))" }} />
              </div>
            </div>

          </div>

          <div className="flex flex-col w-52 shrink-0">

            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.35)" }}>Navigation</p>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 mb-1 cursor-pointer" style={{ backgroundColor: "rgba(244,166,52,0.12)", border: "0.5px solid rgba(244,166,52,0.25)" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f4a634" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></svg>
              <span className="text-sm font-semibold" style={{ color: "#f4a634" }}>Exchange</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 mb-1 cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Mine</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 mb-1 cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Friends</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 mb-1 cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Earn</span>
            </div>

            <div className="flex items-center gap-3 rounded-xl px-4 py-3 cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" /></svg>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>Airdrop</span>
            </div>

          </div>

        </div>
      </div>
    </>
  )
}

export default App