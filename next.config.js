/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'out',
  images: {
    unoptimized: true,
  },
  // Configuration des chemins de base
  basePath: '',
  // Configuration du préfixe des assets pour la production
  assetPrefix: process.env.NODE_ENV === 'production' ? 'https://mazisharklive.web.app' : '',
  // Variables d'environnement
  env: {
    NEXT_PUBLIC_API_BASE: 'https://mazisharkfastapi.vercel.app'
  },
  // Forcer la génération dans le dossier 'out'
  generateBuildId: async () => 'build',
  // Désactiver le cache
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2,
  },
  // Nettoyer le dossier de sortie
  cleanDistDir: true,
}

module.exports = nextConfig