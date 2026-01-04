/*
    ----------------------------------------------------------------------
    ----------  /jquery.antonydev.tech/  ---------------------------------
    ----------  /01-udemy/  ----------------------------------------------
    ----------  /07-jquery-in-action-build-20-jquery-projects/  ----------
    ----------  /src/routes/  --------------------------------------------
    ----------  /routes-01-introduccion.js  ------------------------------
    ----------------------------------------------------------------------
*/



/**
 * @typedef {import('../types/route-types.js').Route} Route
 */


/**
 *  - `Array de objetos de tipo Route` que definen las `rutas de la aplicación SPA`
 *  @type {Route[]}
 */

export const routes01Introduccion = [

    {
        id: 'introduccion',
        favicon: "/01-udemy/07-jquery-in-action-build-20-jquery-projects/assets/favicon/jquery-favicon.ico",
        pageTitle: "Introducción a jQuery",
        path: "/introduccion",
        components: {
            "#layoutHeader": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-header.html",
            "#btnNavbar": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/buttons/btn-navbar.html",
            "#btnNavbarThemesJQueryUI": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/buttons/btn-navbar-themes-jquery-ui.html",
            "#layoutNavbar": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-navbar.html",
            "#layoutNavbarThemesUI": '/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-navbar-themes-jquery-ui.html',
            "#layoutMain": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/pages/01-introduccion-jquery/00-introduccion-jquery.html",
            "#layoutFooter": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-footer.html",
        },
        headerTitle: "1 - Introducción a jQuery",
        styles: [
            { href: "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/styles/pages/01-introduccion-jquery.css" }
        ],
        scripts: [
            { src: "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/scripts/tooltips.js" }
        ]
    }
   
];
