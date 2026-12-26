---
{"dg-publish":true,"dg-path":"Articulos/2011-04-21-openlayers-y-pestanas-de-jquery/OpenLayers and tabs with jQuery.md","dg-permalink":"en/articles/openlayers-jquery-tabs","permalink":"/en/articles/openlayers-jquery-tabs/","title":"OpenLayers and tabs with jQuery","tags":["jquery","jqueryui","openlayers","popup","tabs"],"dg-note-properties":{"title":"OpenLayers and tabs with jQuery","date":"2011-04-21","categories":["gis","javascript"],"tags":["jquery","jqueryui","openlayers","popup","tabs"],"description":"How to include jQuery UI tabs inside an OpenLayers popup, with the full code.","lang":"en","translation":"/articulos/openlayers-pestanas-jquery/"}}
---


In this article we're going to see how to include jquery tabs (_jqueryui tabs_) inside an OpenLayers popup.

![jquerytabsenopenlayers.png](/img/user/Blog/Articulos/2011-04-21-openlayers-y-pestanas-de-jquery/media/jquerytabsenopenlayers.png)

## jQuery

 [jQuery](http://jquery.com/)  has become the go-to library for extending standard javascript in modern web pages. If you develop for the web, you have to know it. But... _how do you work with jQuery + OpenLayers?_

1. There are some attempts at developing a jQuery plugin that allows working with OpenLayers, such as [MapQuery](http://blog.spaziogis.it/static/jquerymap/), formerly called GeoJQuery. The project is quite new, but it will be worth following its progress; perhaps soon it will be an alternative to [GeoExt](http://www.geoext.org/).
2. In the meantime, it's more common that we have a project running with OpenLayers and want to use jQuery for specific things, especially some visual component or **jqueryui** widget, such as tabs or an accordion ([accordion](http://jqueryui.com/demos/tabs/))

Let's see how to do it in case 2, with a simple example.

## Full code

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pestañas de jQuery en OpenLayers</title>
    
    <!-- Estilos de jQuery UI -->
    <link rel="stylesheet" href="https://code.jquery.com/ui/1.12.1/themes/base/jquery-ui.css">
    
    <!-- Librerías necesarias -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://code.jquery.com/ui/1.12.1/jquery-ui.js"></script>
    <script src="https://openlayers.org/api/OpenLayers.js"></script>
    
    <style>
        #mapa {
            width: 512px;
            height: 512px;
            border: 1px solid #ccc;
        }
    </style>
</head>
<body>
    <div id="mapa"></div>
    <script>
        // Función para preparar el contenido del popup con pestañas
        function prepararFicha(ciudad) {
            var div = $("<div>");
            var contenido = $("<div id='popupConTabs' style='font-size: 9px;'>");

            var titulos = $("<ul>")
                .append("<li><a href='#tab-1'>Atributos</a></li>")
                .append("<li><a href='#tab-2'>Wikipedia</a></li>");

            contenido.append(titulos);

            // Pestaña 1 - Información de la ciudad
            var p1 = $("<div id='tab-1'>").append(
                $("<p>").html(
                    "<b>Nombre:</b> " + ciudad.attributes.Nombre + "<br/>" +
                    "<b>Habs.:</b> " + ciudad.attributes.Habitantes
                )
            );
            contenido.append(p1);

            // Pestaña 2 - Enlace a Wikipedia
            var p2 = $("<div id='tab-2'>").append(
                $("<p>").html("<a href='" + ciudad.attributes.Wikipedia + "' target='_blank'>Wikipedia</a>")
            );
            contenido.append(p2);

            div.append(contenido);
            return div.html();
        }

        // Definiciones de proyecciones
        var WGS84 = new OpenLayers.Projection("EPSG:4326");
        var MERCATOR = new OpenLayers.Projection("EPSG:900913");

        // Definir el encuadre inicial del mapa
        var peninsula = new OpenLayers.Bounds(-18.0, 26.0, 6.0, 44.0).transform(WGS84, MERCATOR);
        var mapa = new OpenLayers.Map("mapa");
        mapa.addLayer(new OpenLayers.Layer.OSM());
        mapa.zoomToExtent(peninsula);

        // Crear una capa vectorial y añadir una ciudad
        var ciudades = new OpenLayers.Layer.Vector("Ciudades");
        mapa.addLayer(ciudades);

        var geometria = new OpenLayers.Geometry.Point(-3.8, 43.46).transform(WGS84, MERCATOR);
        var atributos = {
            Nombre: "Santander",
            Habitantes: 181589,
            Wikipedia: "http://es.wikipedia.org/wiki/Santander_(Espa%C3%B1a)"
        };

        var santander = new OpenLayers.Feature.Vector(geometria, atributos);
        ciudades.addFeatures([santander]);

        // Control de selección de elementos en el mapa
        var controlSeleccion = new OpenLayers.Control.SelectFeature(ciudades);
        mapa.addControl(controlSeleccion);
        controlSeleccion.activate();

        // Variables para los popups
        var popup;

        // Evento cuando se selecciona una ciudad
        ciudades.events.on({
            featureselected: function (e) {
                var ciudad = e.feature;
                var html = prepararFicha(ciudad);

                popup = new OpenLayers.Popup.FramedCloud(
                    "Info ciudad",
                    ciudad.geometry.getBounds().getCenterLonLat(),
                    null,
                    html,
                    null,
                    true,
                    function () {
                        controlSeleccion.unselect(ciudad);
                    }
                );

                popup.minSize = new OpenLayers.Size(300, 100);
                ciudad.popup = popup;
                mapa.addPopup(popup);

                // Activación de las pestañas de jQuery UI
                $("#popupConTabs").tabs();
            },
            featureunselected: function (e) {
                var ciudad = e.feature;
                if (ciudad.popup) {
                    mapa.removePopup(ciudad.popup);
                    ciudad.popup.destroy();
                    ciudad.popup = null;
                }
            }
        });
    </script>
</body>
</html>
```

http://jsfiddle.net/VictorVelarde/DbCgt/
