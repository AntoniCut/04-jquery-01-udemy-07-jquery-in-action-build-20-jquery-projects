/*
    ----------------------------------------------------------------------
    ----------  /jquery.antonydev.tech/  ---------------------------------
    ----------  /01-udemy/  ----------------------------------------------
    ----------  /07-jquery-in-action-build-20-jquery-projects/  ----------
    ----------  /src/routes/  --------------------------------------------
    ----------  /routes-00-home.js  --------------------------------------
    ----------------------------------------------------------------------
*/



/**
 * @typedef {import('../types/route-types.js').Route} Route
 */


/**
 *  - `Array de objetos de tipo Route` que definen las `rutas de la aplicación SPA`
 *  @type {Route[]}
 */

export const routes00Home = [

    {
        id: 'home',
        favicon: "/01-udemy/07-jquery-in-action-build-20-jquery-projects/assets/favicon/jquery-favicon.ico",
        pageTitle: "jQuery in Action - Build 20 jQuery Projects",
        path: "/",
        components: {
            "#layoutHeader": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-header.html",
            "#btnNavbar": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/buttons/btn-navbar.html",
            "#btnNavbarThemesJQueryUI": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/buttons/btn-navbar-themes-jquery-ui.html",
            "#layoutNavbar": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-navbar.html",
            "#layoutNavbarThemesUI": '/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-navbar-themes-jquery-ui.html',
            "#layoutMain": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/pages/00-home.html",
            "#layoutFooter": "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/components/layout/layout-footer.html",
        },
        headerTitle: "jQuery in Action - Build 20 jQuery Projects",
        styles: [
            { href: "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/styles/pages/00-home.css" }
        ],
        scripts: [
            { src: "/01-udemy/07-jquery-in-action-build-20-jquery-projects/src/scripts/tooltips.js" }
        ]
    }
   
];
