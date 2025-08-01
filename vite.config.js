import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // define: {
  //   'process.env': process.env, // Ensures process.env variables are available
  // },
  // server: {
  //   host: 'localhost', // Use localhost explicitly
  // },
  base: "/"
});
