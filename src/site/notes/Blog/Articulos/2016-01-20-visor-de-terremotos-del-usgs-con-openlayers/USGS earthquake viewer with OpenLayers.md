---
{"dg-publish":true,"dg-path":"Articulos/2016-01-20-visor-de-terremotos-del-usgs-con-openlayers/USGS earthquake viewer with OpenLayers.md","dg-permalink":"en/articles/usgs-earthquake-viewer","permalink":"/en/articles/usgs-earthquake-viewer/","title":"USGS earthquake viewer with OpenLayers","tags":["geojson","openlayers"],"dg-note-properties":{"title":"USGS earthquake viewer with OpenLayers","date":"2016-01-20","categories":["javascript"],"tags":["geojson","openlayers"],"coverImage":"Blog/Articulos/2016-01-20-visor-de-terremotos-del-usgs-con-openlayers/media/thumbnail.png","description":"An OpenLayers 3 viewer that shows the world's most recent earthquakes from the USGS GeoJSON feed, with automatic updating.","lang":"en","translation":"/articulos/visor-terremotos-usgs/"}}
---


This post presents a small example of a viewer, which shows the most recent earthquakes in the world, using the _OpenLayers 3_ library.

![](/img/user/Blog/Articulos/2016-01-20-visor-de-terremotos-del-usgs-con-openlayers/media/thumbnail.png)

The earthquakes are read from a remote source, in _Geojson_ format, and are updated automatically, thanks to a great _feed_ service from the [USGS](http://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php)

- The viewer can be seen working, thanks to _bl.ocks.org_ here: http://bl.ocks.org/VictorVelarde/raw/5021e3679dad1305d570/
- And as for the HTML and JavaScript code, it's simple and can be seen in this _gist_: https://gist.github.com/VictorVelarde/5021e3679dad1305d570

```html
<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <title>Ejemplo sencillo con OL3</title>
    <link href="http://fonts.googleapis.com/css?family=Open+Sans|Dosis:400,800" rel="stylesheet" type="text/css" />

    <!-- Versión específica vs. master | min vs. debug -->
    <link rel="stylesheet" href="http://openlayers.org/en/v3.12.1/css/ol.css" type="text/css">
    <script src="http://openlayers.org/en/v3.12.1/build/ol-debug.js"></script>

    <style>
        /* General */
        
        h1 {
            font-family: 'Dosis', sans-serif;
            font-weight: 400;
            font-size: 40px;
            line-height: 46px;
            margin-bottom: 10px;
            color: #E50275;
        }
        
        body {
            font-family: 'Open Sans', sans-serif;
            background-color: #F7FBFF;
        }
        
        .ficha {
            color: #03A1C4;
        }
    </style>
</head>

<body>
    <h1>Mapa de terremotos significativos el último mes (USGS)</h1>

    <div id="mapa" style="height: 400px; border: 2px gray solid;"></div>
    <div id="seleccion" style="margin-top:10px"></div>

    <!-- JavaScript -->
    <script>
        var mapa = new ol.Map({
            layers: [new ol.layer.Tile({
                source: new ol.source.OSM()
            })],
            target: 'mapa',
            view: new ol.View({
                center: [0, 0],
                zoom: 2
            })
        });

        mapa.addControl(new ol.control.OverviewMap());

        // carga de datos
        var urlTerremotos = 'http://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/significant_month.geojson';
        var capaTerremotos = new ol.layer.Vector({
            source: new ol.source.Vector({
                url: urlTerremotos,
                format: new ol.format.GeoJSON()
            })
        });
        mapa.addLayer(capaTerremotos);

        // interacción capa vectorial
        var seleccion = new ol.interaction.Select();
        mapa.addInteraction(seleccion);
        seleccion.on('select', function (e) {
            // ol.interaction.SelectEvent
            var div = document.getElementById('seleccion');
            var seleccionados = e.target.getFeatures();
            var html = '';
            seleccionados.forEach(function (t) {
                html += '<div class="ficha"><ul>';
                html += '<li><strong>Lugar</strong>: ' + t.get('place') + '</li>';
                html += '<li><strong>Magnitud</strong>: ' + t.get('mag') + '</li>';
                html += '<li><strong>Fecha</strong>: ' + new Date(t.get('time')).toLocaleDateString() + '</li>';
                html += '</ul></div>';
            });
            div.innerHTML = html;
        });
    </script>

</body>
</html>
```

---

> **About gist & bl.ocks**: \* _[gist](https://gist.github.com/)_. This is a free github service for hosting small code examples, which are persisted on a _git_ repository. Thanks to that they can be modified from any computer with a git client. \* _[bl.ocks.org](http://bl.ocks.org/)_. A service, from the creator of D3, which, by following a few conventions in the gist, gives access to its live code, together with its source, allowing self-documented mini-projects.

_Note_: This example is presented in the last video of the series of seminars on JavaScript, made for geospatialtraining.com (see [Introductory videos on JavaScript](https://victorvelarde.wordpress.com/2016/01/12/videos-introduccion-a-javascript/))

[Explanatory video](https://youtu.be/ik6F38PPBYw) (in Spanish)
