import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import admin from './server/vite-admin.js';
export default defineConfig({ plugins: [react(), admin()], base: './', server: { fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.notlar/**'] }, watch: { ignored: ['**/.notlar/**'] } } });
