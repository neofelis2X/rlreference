// @ts-check
import { defineConfig } from 'astro/config'

import tailwindcss from '@tailwindcss/vite'

// create raw structure
// style own pages
// use as ui reference: https://clerk.com/docs
// another reference: https://vault.llbbl.com
// use components: https://free-astro-components.vercel.app

// https://astro.build/config
export default defineConfig({
    vite: {
        plugins: [tailwindcss()],
    },
})

