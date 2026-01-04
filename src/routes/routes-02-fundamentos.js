/*
    ----------------------------------------------------------------------
    ----------  /jquery.antonydev.tech/  ---------------------------------
    ----------  /01-udemy/  ----------------------------------------------
    ----------  /07-jquery-in-action-build-20-jquery-projects/  ----------
    ----------  /src/routes/  --------------------------------------------
    ----------  /routes-02-fundamentos.js  -------------------------------
    ----------------------------------------------------------------------
*/



/**
 * @typedef {import('../types/route-types.js').Route} Route
 */


/**
 *  - `Array de objetos de tipo Route` que definen las `rutas de la aplicación SPA`
 *  @type {Route[]}
 */

export const routes02Fundamentos = [

    {
        id: 'fundamentos',
        favicon: "/01-udemy/07-jquery-in-action-build-20-jquery-projects/assets/favicon/jquery-favicon.ico",
        pageTitle: "Fundamentos de jQuery",
        path: "/fundamentos",
        components: {
            "#layoutHeader": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-header.html",
            "#btnNavbar": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/buttons/btn-navbar.html",
            "#btnNavbarThemesJQueryUI": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/buttons/btn-navbar-themes-jquery-ui.html",
            "#layoutNavbar": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-navbar.html",
            "#layoutNavbarThemesUI": '/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-navbar-themes-jquery-ui.html',
            "#layoutMain": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/pages/02-fundamentos-de-jquery/00-fundamentos-jquery.html",
            "#layoutFooter": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-footer.html",
        },
        headerTitle: "2 - Fundamentos de jQuery",
        styles: [
            { href: "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/styles/pages/02-fundamentos-de-jquery.css" }
        ],
        scripts: [
            { src: "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/scripts/tooltips.js" }
        ]
    }
   
];
