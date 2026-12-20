const mix = require("laravel-mix");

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
