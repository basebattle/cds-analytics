"use client"
import { useState, useEffect } from 'react'

export default function CDSHooksPage() {
    const [patientId, setPatientId] = useState('5f64479f-fa77-4699-8709-400070245c60')
    const [cards, setCards] = useState<any[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const fetchCards = async () => {
        setLoading(true)
        setError('')
        try {
            // Mocking the CDS Hook Request payload format
            const payload = {
                hook: 'patient-view',
                hookInstance: 'd1577c69-dfbe-44ad-ba6d-3e05e953b2ea',
                context: { patientId },
                prefetch: {}
            }

            // In a real env, this points to process.env.NEXT_PUBLIC_CDS_api
            const res = await fetch('http://localhost:8000/cds-services/llm-patient-view', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
            if (!res.ok) throw new Error('API Error')
            const data = await res.json()
            setCards(data.cards || [])
        } catch (err: any) {
            setError('Failed to fetch cards. Is the backend running?')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="p-8 max-w-4xl mx-auto space-y-8">
            <header className="border-b border-white/20 pb-4">
                <h1 className="text-3xl font-bold" style={{ color: "var(--primary)" }}>CDS Hooks Mock EHR</h1>
                <p className="text-gray-400 mt-2">Triggering clinical decision support events from within the workflow.</p>
            </header>

            <section className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur">
                <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 w-full">
                        <label className="block text-sm text-gray-400 mb-1">Simulated Session Patient ID</label>
                        <input
                            type="text"
                            value={patientId}
                            onChange={e => setPatientId(e.target.value)}
                            className="w-full bg-black/40 border border-white/20 rounded p-3 text-white focus:outline-none focus:border-[var(--accent)]"
                        />
                    </div>
                    <button
                        onClick={fetchCards}
                        disabled={loading}
                        className="bg-[var(--accent)] text-black font-bold px-6 py-3 rounded hover:opacity-90 disabled:opacity-50 whitespace-nowrap transition-opacity"
                    >
                        {loading ? 'Simulating Open Chart...' : 'Open Chart (Trigger patient-view)'}
                    </button>
                </div>
                {error && <div className="text-red-400 mt-4 text-sm font-semibold">{error}</div>}
            </section>

            <section className="space-y-6">
                <h2 className="text-2xl font-bold">Returned Intervention Cards</h2>

                {!cards.length && !loading && (
                    <div className="text-gray-500 italic p-8 text-center border border-dashed border-white/10 rounded-2xl">
                        Waiting for EHR event hook...
                    </div>
                )}

                {cards.map((card, i) => {
                    let indicatorColor = 'bg-gray-600'
                    if (card.indicator === 'warning') indicatorColor = 'bg-[var(--gold)] text-black'
                    if (card.indicator === 'info') indicatorColor = 'bg-[var(--blue)] text-white'
                    if (card.indicator === 'critical') indicatorColor = 'bg-red-600 text-white'

                    return (
                        <div key={i} className="bg-white/10 border border-white/10 rounded-xl overflow-hidden backdrop-blur flex">
                            <div className={`w-3 ${indicatorColor} shrink-0`} />
                            <div className="p-6 flex-1 space-y-4">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-xl font-bold">{card.summary}</h3>
                                    <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${indicatorColor}`}>
                                        {card.indicator}
                                    </span>
                                </div>
                                <p className="text-gray-300 leading-relaxed text-sm">{card.detail}</p>
                                <div className="text-xs text-gray-500 font-mono">Source: {card.source.label}</div>

                                {(card.suggestions?.length > 0 || card.links?.length > 0) && (
                                    <div className="border-t border-white/10 pt-4 flex gap-3 mt-4 flex-wrap">
                                        {card.suggestions?.map((s: any, idx: number) => (
                                            <button key={idx} className="bg-[var(--primary)] hover:bg-opacity-80 text-white px-4 py-2 rounded text-sm font-semibold transition-colors">
                                                {s.label}
                                            </button>
                                        ))}
                                        {card.links?.map((l: any, idx: number) => (
                                            <a key={idx} href={l.url} target="_blank" className="border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white px-4 py-2 rounded text-sm font-semibold transition-colors">
                                                {l.label}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
            </section>

        </main>
    )
}
