import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {VitePWA} from 'vite-plugin-pwa'

export default defineConfig({
  plugins:[
    react(),
    VitePWA({
      registerType:'autoUpdate',
      includeAssets:['icon-192.png','icon-512.png'],
      manifest:{
        name:"O'quv markazi",
        short_name:"O'quv markazi",
        start_url:'/',
        display:'standalone',
        background_color:'#030b1f',
        theme_color:'#030b1f',
        icons:[
          {src:'/icon-192.png',sizes:'192x192',type:'image/png'},
          {src:'/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}
        ]
      }
    })
  ]
})
