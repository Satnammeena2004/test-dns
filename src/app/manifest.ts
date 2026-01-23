import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'Satnam Portfolio',
        short_name: 'Satnam',
        description: 'Full Stack Developer Portfolio — Next.js , MERN Stack & DevOps',
        start_url: '/',
        display: 'standalone',
        background_color: '#000',
        theme_color: '#0f172a',
        icons: [
            {
                src: '/favicon.ico',
                sizes: '192x192',
                type: 'image/png',
            }
        ],
    }
}
