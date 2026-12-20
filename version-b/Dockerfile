# Imagen de producción para Render (o cualquier host con Docker).
# Etapas: 1) assets con Laravel Mix, 2) dependencias de Composer, 3) PHP + Apache.

# ---------- 1. Assets (Stylus + jQuery) ----------
FROM node:24-alpine AS assets
WORKDIR /app
COPY package.json package-lock.json .npmrc ./
RUN npm ci
COPY webpack.mix.js ./
COPY resources ./resources
COPY public ./public
RUN npm run build

# ---------- 2. Dependencias PHP ----------
FROM composer:2 AS vendor
WORKDIR /app
COPY composer.json composer.lock ./
# Sin scripts: package:discover necesita el código de la app, se ejecuta en la etapa final.
RUN composer install --no-dev --no-scripts --no-autoloader --no-interaction --prefer-dist --ignore-platform-reqs

# ---------- 3. Runtime ----------
FROM php:8.4-apache

# Render inyecta PORT (10000 por defecto); en local se puede cambiar con -e PORT=...
ENV PORT=10000 \
    APACHE_DOCUMENT_ROOT=/var/www/html/public

# Valores de producción por defecto (equivalen a .env.example). APP_KEY y APP_URL se
# definen en Render; cualquier variable puesta allí reemplaza a estas.
ENV APP_NAME="Giunti Psychometrics" \
    APP_ENV=production \
    APP_DEBUG=false \
    APP_LOCALE=it \
    APP_FALLBACK_LOCALE=it \
    APP_FAKER_LOCALE=it_IT \
    APP_MAINTENANCE_DRIVER=file \
    LOG_CHANNEL=stderr \
    LOG_LEVEL=warning \
    SESSION_DRIVER=file \
    SESSION_LIFETIME=120 \
    CACHE_STORE=file \
    QUEUE_CONNECTION=sync

RUN a2enmod rewrite headers \
    && sed -ri 's!Listen 80!Listen ${PORT}!' /etc/apache2/ports.conf \
    && sed -ri 's!<VirtualHost \*:80>!<VirtualHost *:${PORT}>!' /etc/apache2/sites-available/000-default.conf \
    && sed -ri 's!/var/www/html!${APACHE_DOCUMENT_ROOT}!g' /etc/apache2/sites-available/000-default.conf \
    && printf '<Directory ${APACHE_DOCUMENT_ROOT}>\n    AllowOverride All\n    Require all granted\n</Directory>\n' \
        > /etc/apache2/conf-available/laravel.conf \
    && a2enconf laravel \
    && mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini" \
    && docker-php-ext-install opcache

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html
COPY . .
COPY --from=vendor /app/vendor ./vendor
COPY --from=assets /app/public/css ./public/css
COPY --from=assets /app/public/js ./public/js
COPY --from=assets /app/public/fonts ./public/fonts
COPY --from=assets /app/public/mix-manifest.json ./public/mix-manifest.json

RUN composer dump-autoload --optimize --no-dev --classmap-authoritative \
    && php artisan package:discover --ansi \
    && chown -R www-data:www-data storage bootstrap/cache

COPY docker/start.sh /usr/local/bin/start
RUN chmod +x /usr/local/bin/start

EXPOSE 10000
CMD ["start"]
