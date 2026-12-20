#!/bin/sh
set -e

# Las cachés se generan al arrancar porque dependen de las variables de entorno de Render.
php artisan config:cache
php artisan route:cache
php artisan view:cache

chown -R www-data:www-data storage bootstrap/cache

exec apache2-foreground
