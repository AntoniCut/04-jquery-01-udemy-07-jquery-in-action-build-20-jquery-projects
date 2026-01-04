/*
    ----------------------------------------------------------------------
    ----------  /jquery.antonydev.tech/  ---------------------------------
    ----------  /01-udemy/  ----------------------------------------------
    ----------  /07-jquery-in-action-build-20-jquery-projects/  ----------  
    ----------  /src/spa/  -----------------------------------------------
    ----------  /spa-jquery-in-action.js  --------------------------------
    ----------------------------------------------------------------------
*/


import {

    routes00Home,
    routes01Introduccion,
    routes02Fundamentos

} from '../routes/index.js';    


/**
 * @typedef {import('../types/route-types.js').Route} Route
 * @typedef {import('../types/config-option-spa-types.js').ConfigOptionsSPA} ConfigOptionsSPA
 */



/**
 *  -------------------------------
 *  ----- `spaJQueryInAction` -----
 *  -------------------------------
 * 
 * - Inicializa la lógica SPA usando jQuery.
 * - Configura las rutas del proyecto y las pasa al plugin dinámico
 *   `spaWithMethodLoadFromJQuery`.
 * - Se encarga únicamente de:
 *   -   ✔ cargar las rutas
 *   -   ✔ pasar la configuración al plugin
 *   -   ✔ inicializar la SPA
 */
    
export const spaJQueryInAction = () => {

    console.log('\n');
    console.warn('-----  spa-jquery-in-action.js cargado  -----');
    console.log('\n');

    /**
     * - Array que combina todas las rutas definidas para la aplicación SPA.
     * @type {Route[]}
     */
    const allRoutes = [
        ...routes00Home,
        ...routes01Introduccion,
        ...routes02Fundamentos
    ];

    /**
     * - Contenedor raíz de la SPA
     * @type {JQuery<HTMLDivElement>}
     */
    const $layout = $('#layout');

    /**
     * - Opciones para el plugin SPA
     *
     * @example - route.components = { "#selector": "archivo.html" }
     *
     * @type {ConfigOptionsSPA}
     */

    const optionsPluginsSPA = {
        routes: allRoutes,
        base: '/01-udemy/07-jquery-in-action-build-20-jquery-projects',
        draggable: true
    };

    //  ----------  Invocamos el Plugins  --  jquery.spa-with-method-load-from-jquery.js - v4  ----------
    $layout.spaWithMethodLoadFromJQuery(optionsPluginsSPA);


};
