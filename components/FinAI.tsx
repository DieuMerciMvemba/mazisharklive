import { useState } from 'react'

const prompts = [
	"Pourquoi les requins sont-ils importants ?",
	"Pourquoi prédire leur localisation est utile ?",
	"Comment ces prévisions influencent les décisions humaines ?"
]

const replies: Record<string, string> = {
	"Pourquoi les requins sont-ils importants ?": "Les requins régulent les chaînes alimentaires marines. Les protéger, c'est préserver l'équilibre des océans.",
	"Pourquoi prédire leur localisation est utile ?": "Anticiper leur présence aide à concilier conservation et activités humaines (pêche, baignade).",
	"Comment ces prévisions influencent les décisions humaines ?": "Elles guident la gestion des zones protégées, l'information des usagers et les politiques publiques."
}

export default function FinAI() {
	const [history, setHistory] = useState<{ role: 'user'|'bot'; text: string }[]>([])
	const [input, setInput] = useState('')

	const ask = (q: string) => {
		const r = replies[q] || "Je préparerai une réponse pédagogique détaillée bientôt."
		setHistory(h => [...h, { role: 'user', text: q }, { role: 'bot', text: r }])
	}

	const onSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (!input.trim()) return
		ask(input.trim())
		setInput('')
	}

	return (
		<div className="panel">
			<h3>Fin AI - Assistant Virtuel</h3>
			<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
				{prompts.map(p => (
					<button key={p} className="button" onClick={() => ask(p)}>{p}</button>
				))}
			</div>
			<div style={{ maxHeight: 240, overflowY: 'auto', padding: 8, border: '1px solid #2a3553', borderRadius: 8, marginBottom: 8 }}>
				{history.length === 0 && <p className="muted">Pose une question ou clique sur un exemple.</p>}
				{history.map((m, i) => (
					<div key={i} style={{ marginBottom: 6 }}>
						<strong>{m.role === 'user' ? 'Toi' : 'Fin AI'}:</strong> {m.text}
					</div>
				))}
			</div>
			<form onSubmit={onSubmit} style={{ display: 'flex', gap: 8 }}>
				<input value={input} onChange={e => setInput(e.target.value)} placeholder="Écris ta question…" style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #2a3553', background: '#0b1221', color: 'white' }} />
				<button className="button" type="submit">Envoyer</button>
			</form>
		</div>
	)
}

