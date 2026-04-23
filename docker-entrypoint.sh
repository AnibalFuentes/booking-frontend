#!/bin/sh
set -e

# Crear configuración runtime con API_URL vacío
cat > /app/public/runtime-env.js << EOF
window.__RUNTIME_CONFIG__ = {
  API_URL: ''
};
EOF

echo "✅ API_URL configurada como: '' (usando proxy de Nginx)"

# Iniciar supervisor
exec /usr/bin/supervisord -c /etc/supervisord.conf