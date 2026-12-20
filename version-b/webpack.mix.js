const mix = require("laravel-mix");

// Sin esto, en producción mix.version() busca las fuentes en /fonts (raíz del disco) y el build falla.
mix.setPublicPath("public");

mix.js("resources/js/app.js", "public/js")
    .stylus("resources/stylus/app.styl", "public/css")
    .options({ processCssUrls: true })
    .disableSuccessNotifications()
    .override((config) => {
        config.plugins = config.plugins.filter(
            (plugin) => plugin.constructor.name !== "WebpackBarPlugin",
        );
    });

if (mix.inProduction()) {
    mix.version();
} else {
    mix.sourceMaps(false, "eval-source-map");
}
