#!/bin/sh
set -e

# Configurar BACKEND_URL con valor por defecto si no está definido
BACKEND_URL=${BACKEND_URL:-"http://backend:8080"}
echo "Configurando Backend URL: $BACKEND_URL"

# Reemplazar el placeholder en la configuración de Nginx
sed -i "s|__BACKEND_URL__|$BACKEND_URL|g" /etc/nginx/conf.d/default.conf

# Mostrar la configuración para debugging
echo "Configuración de Nginx:"
cat /etc/nginx/conf.d/default.conf | grep -A2 "proxy_pass"

# Verificar la configuración de Nginx
nginx -t

# Iniciar Nginx
echo "Iniciando Nginx..."
exec nginx -g "daemon off;"