import Link from 'next/link'
import Image from 'next/image'
import { ReactNode } from 'react'

export default function Layout({ children }: { children: ReactNode }) {
	return (
		<div>
			<nav className="navbar">
				<div className="nav-inner">
					<Link href="/" className="brand-link">
					<Image src="/logo.png" alt="MaziShark Logo" width={32} height={32} className="logo" />
					<span className="brand">MaziShark</span>
				</Link>
					<div className="spacer" />
					<Link className="navlink" href="/analysis">Analyse</Link>
					<Link className="navlink" href="/charts">Graphiques</Link>
					<Link className="navlink" href="/layers">Couches</Link>
					<Link className="navlink" href="/predict">Prédiction</Link>
					<Link className="navlink" href="/about">À propos</Link>
				</div>
			</nav>
			<main className="container">{children}</main>
		</div>
	)
}

