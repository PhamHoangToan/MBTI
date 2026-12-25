import type { NextConfig } from 'next'

const config: NextConfig = { output: 'export', trailingSlash: true, images: { unoptimized: true }, turbopack: { root: import.meta.dirname }, agentRules: false, experimental: { agentUpgrade: false } }
export default config
