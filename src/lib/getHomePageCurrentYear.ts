// Core
import { cacheLife } from 'next/cache'

export async function getHomePageCurrentYear() {
    'use cache'
    cacheLife('days')
    return new Date().getFullYear()
}
