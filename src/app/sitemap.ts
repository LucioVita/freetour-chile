import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://freewalkingtoursantiago.cl'

    const tours = [
        'tour-barrio-italia-mut',
        'tour-teleferico-mut',
    ]

    const tourEntries = tours.map((slug) => ({
        url: `${baseUrl}/tours/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    const infoPages = ['nosotros', 'contacto', 'privacidad'].map((path) => ({
        url: `${baseUrl}/${path}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }))

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily' as const,
            priority: 1,
        },
        ...tourEntries,
        ...infoPages,
    ]
}
