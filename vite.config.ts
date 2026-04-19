// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import tailwindcss from '@tailwindcss/vite'
// import { resolve } from 'path'

// // https://vite.dev/config/
// export default defineConfig({
//   build:{
//     rolldownOptions:{
//       input:{
//         main:resolve(__dirname,'index.html'),
//         background:resolve(__dirname,"src/background/index.ts"),
//         content:resolve(__dirname,'src/content/content.ts')
//       },
//       output:{
//         name:'[name].js'
//       }
//     },
//     outDir:"dist"
//   },
//   plugins: [
//     react(),
//     tailwindcss()
//   ],
// })

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  build: {
    outDir: "dist",
    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),   // ✅ ADD THIS
        background: resolve(__dirname, 'src/background/index.ts'),
        content:resolve(__dirname,'src/content/content.ts')
      },

      output: {
        entryFileNames: (chunk) => {
          return `${chunk.name}.js`; // 👈 CRITICAL FIX
        },
      },
    },
  },
});