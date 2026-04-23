/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // CAMBIO CLAVE: genera archivos estáticos como Angular
  images: {
    unoptimized: true,  // Necesario para export estático
  },
  trailingSlash: true,  // Opcional: mismo comportamiento que Angular
}

module.exports = nextConfig