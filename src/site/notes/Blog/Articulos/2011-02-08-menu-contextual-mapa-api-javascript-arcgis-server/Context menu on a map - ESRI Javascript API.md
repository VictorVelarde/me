---
{"dg-publish":true,"dg-path":"Articulos/2011-02-08-menu-contextual-mapa-api-javascript-arcgis-server/Context menu on a map - ESRI Javascript API.md","dg-permalink":"en/articles/context-menu-arcgis-server","permalink":"/en/articles/context-menu-arcgis-server/","title":"Context menu on a map - ESRI Javascript API","tags":["arcgisserver","dojo","menu","popup"],"dg-note-properties":{"title":"Context menu on a map - ESRI Javascript API","date":"2011-02-08","categories":["esri","javascript"],"tags":["arcgisserver","dojo","menu","popup"],"description":"Guide to adding a right-click context menu to a map built with the ESRI JavaScript API, with zoom and coordinate capture.","lang":"en","translation":"/articulos/menu-contextual-arcgis-server/"}}
---


What follows is a short guide to something I find very useful: generating a context menu tied to the right mouse button when you're over the map. Besides having the typical top toolbar, with this kind of menu we can have at hand any action callable from javascript that interests us, such as zooming in further on a point or grabbing the coordinates of the click and using them for another action such as geocoding.

The end result would be something like this:
![menumapa.png](/img/user/Blog/Articulos/2011-02-08-menu-contextual-mapa-api-javascript-arcgis-server/media/menumapa.png)

For the menu we're going to use the Javascript library dojo, and the map will be built with the [ESRI Javascript API](http://help.arcgis.com/EN/webapi/javascript/arcgis/index.html).

We'll take as a base an [ESRI example for displaying a topographic map](http://resources.esri.com/help/9.3/arcgisserver/apis/javascript/arcgis/demos/map/map_topo.html). And now to that code we're going to add the popup menu functionality.

To do so: 

## a) We import the dojo control for the menu.

```javascript
dojo.require("dijit.Menu");
```

## b) We add the markup to the HTML
We add the dialog's markup code to the page's HTML (it could also be created on the fly with javascript). The attributes are important for linking it correctly to the map, and each menu entry has associated whichever javascript function we want:

```html
<div dojotype="dijit.Menu" id="menu" contextmenuforwindow="false" 
     style="display: none;" targetnodeids="map">
    <div dojotype="dijit.MenuItem" onclick="Foo();">Foo</div>
    <div dojotype="dijit.MenuSeparator"></div>
    <div dojotype="dijit.MenuItem" onclick="Bar();">Bar</div>
</div>
```

## c) Capturing the right-click event
And finally, capturing the 'right button click' event and saving the map point. Automatically, right after the event is handled, dojo will take care of showing the popup menu, and we can then use the latest value of the variable _lastPoint_ in our functions.

```js
dojo.connect(map, 'onMouseDown', this, function(evt) {
    if (evt.button !== 2) return; // solo botón derecho
    lastPoint = evt.mapPoint;
});
```

## d) Full code

The full code would be something like: 

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Topographic Map</title>
    <link rel="stylesheet" type="text/css" 
          href="http://serverapi.arcgisonline.com/jsapi/arcgis/1.6/js/dojo/dijit/themes/tundra/tundra.css">
    
    <style>
        html, body {
            height: 100%;
            width: 100%;
            margin: 0;
            padding: 0;
        }
    </style>

    <script type="text/javascript">
        var djConfig = { parseOnLoad: true };
    </script>

    <script type="text/javascript" 
            src="http://serverapi.arcgisonline.com/jsapi/arcgis/?v=1.6">
    </script>

    <script type="text/javascript">
        dojo.require("dijit.layout.BorderContainer");
        dojo.require("dijit.layout.ContentPane");
        dojo.require("esri.map");
        dojo.require("dijit.Menu");

        var map;
        var lastPoint;

        function Foo() {
            alert("x: " + lastPoint.x + " y: " + lastPoint.y);
        }

        function Bar() {
            alert('Bar');
        }

        function init() {
            var initExtent = new esri.geometry.Extent({
                "xmin": -13635568,
                "ymin": 4541606,
                "xmax": -13625430,
                "ymax": 4547310,
                "spatialReference": { "wkid": 102100 }
            });

            map = new esri.Map("map", { extent: initExtent });

            var basemap = new esri.layers.ArcGISTiledMapServiceLayer(
                "http://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer"
            );

            map.addLayer(basemap);

            var resizeTimer;

            dojo.connect(map, 'onLoad', function (theMap) {
                dojo.connect(dijit.byId('map'), 'resize', function () {
                    clearTimeout(resizeTimer);
                    resizeTimer = setTimeout(function () {
                        map.resize();
                        map.reposition();
                    }, 500);
                });
            });

            dojo.connect(map, 'onMouseDown', this, function (evt) {
                if (evt.button !== 2) return; // Only right button
                lastPoint = evt.mapPoint;
            });
        }

        dojo.addOnLoad(init);
    </script>
</head>

<body class="tundra">
    <div dojotype="dijit.layout.BorderContainer" 
         design="headline" 
         gutters="false" 
         style="width: 100%; height: 100%; margin: 0;">
        
        <div id="map" 
             dojotype="dijit.layout.ContentPane" 
             region="center" 
             style="overflow: hidden;">
        </div>
    </div>

    <!-- Right-button menu -->
    <div dojotype="dijit.Menu" id="menu" 
         contextmenuforwindow="false" 
         style="display: none;" 
         targetnodeids="map">
        
        <div dojotype="dijit.MenuItem" onclick="Foo();">Foo</div>
        <div dojotype="dijit.MenuSeparator"></div>
        <div dojotype="dijit.MenuItem" onclick="Bar();">Bar</div>
    </div>
</body>
</html>
```


The latest version of the JS API available that we've tested it with is v2.1, but it shouldn't be a problem to use the code on other versions.
