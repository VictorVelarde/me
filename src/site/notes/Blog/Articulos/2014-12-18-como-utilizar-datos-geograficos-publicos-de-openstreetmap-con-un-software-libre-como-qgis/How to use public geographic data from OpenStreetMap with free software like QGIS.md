---
{"dg-publish":true,"dg-path":"Articulos/2014-12-18-como-utilizar-datos-geograficos-publicos-de-openstreetmap-con-un-software-libre-como-qgis/How to use public geographic data from OpenStreetMap with free software like QGIS.md","dg-permalink":"en/articles/osm-data-qgis","permalink":"/en/articles/osm-data-qgis/","title":"How to use public geographic data from OpenStreetMap with free software like QGIS","tags":["osm","qgis"],"dg-note-properties":{"title":"How to use public geographic data from OpenStreetMap with free software like QGIS","date":"2014-12-18","categories":["gis","opensource"],"tags":["osm","qgis"],"description":"Three examples of using OpenStreetMap data with QGIS: generating a map, doing a network analysis and searching for housing.","lang":"en","translation":"/articulos/datos-osm-qgis/"}}
---


Analyzing spatial data and using it to generate attractive maps for the user is the great strength of Geographic Information Systems (GIS). And if a few years ago GIS software and quality data were only within reach of a few (large corporations, the military, universities...), today any well-trained professional has the possibility of using them quickly and for free. In this post we'll see some possibilities of the combined use of free GIS software like [QGIS](http://www.qgis.org/) and the also free data of [OpenStreetMap](http://www.openstreetmap.org/).

## How do you start working with QGIS and OSM?

By installing the latest version of QGIS Desktop on our computers we'll have a complete desktop GIS software, free and extensible through plugins (detailed installation instructions for v2.6, for Linux, Windows and Mac, at [http://www.qgis.org/es/site/forusers/download.html](http://www.qgis.org/es/site/forusers/download.html)).

OpenStreetMap (OSM) is not just a map: it is a worldwide database with more than 30 GB of vector geographic data with very diverse and detailed information (roads, paths, buildings, restaurants, nature parks...). In recent versions QGIS natively integrates the option to download OSM data, from its menu `Vector - OpenStreetMap (OSM) - Download Data`. This simplifies and speeds up downloading a portion of OSM data, in the form of a `.osm` (XML) vector file.

In this example, we'll use data from the city of Santander, within the geographic area manually defined by the following coordinates: `xmin:-3.8313931 ymin: 43.4449263 | xmax:-3.7658341 ymax: 43.4784917`

> QGIS also lets you download OSM data within the extent of a pre-existing layer or from the current zoom on screen. In any case, it's important that the reference system is WGS84 Longitude / Latitude (EPSG: 4326) or the process won't work correctly. This is because internally the plugin makes use of the [Overpass API](http://wiki.openstreetmap.org/wiki/Overpass_API), which receives the extent coordinates in this system as parameters.

Once the OSM data is downloaded (in a file _santander.osm_, of approx. 5 MB), it can be loaded directly into QGIS, using the menu option `Layer - Add Layer - Add Vector Layer` (and then selecting _points / lines / multipolygons_).

![osm_base.png](/img/user/Blog/Articulos/2014-12-18-como-utilizar-datos-geograficos-publicos-de-openstreetmap-con-un-software-libre-como-qgis/media/osm_base.png)
Fig.1: OSM data with the default styles in QGIS

Once we have the data we can begin the process of exploiting and analyzing it, using different QGIS tools. Below we'll briefly show 3 illustrative examples:

## Example 1. Using OSM to generate a map

It's possible to take the OSM data and use QGIS to generate a 100% customized map, selecting each feature to display, its labeling, its style... until we get a base map or thematic map tailored to our needs.

QGIS provides a mechanism to persist display rules through reusable style files (_.qml_). For example, there are some public .qml files that give a 'googlemaps' look to a batch of .OSM data, and if we apply them to our OSM layers (layer menu `Properties - Load Style`) the result is a base map like the following:

![osm_estilos.png](/img/user/Blog/Articulos/2014-12-18-como-utilizar-datos-geograficos-publicos-de-openstreetmap-con-un-software-libre-como-qgis/media/osm_estilos.png)
Fig.2: Same OSM data, with the styles osm\_spatialite\_googlemaps\_.qml, taken from https://github.com/anitagraser/QGIS-resources/tree/master/qgis2/osm\_spatialite\

> The .qml files used are for QGIS version 2.4 and not all OSM object types are covered, such as 'beaches' (category _natural:beach_), so for an optimal result the styles need more work.


## Example 2. Using OSM for a network analysis

OSM includes an especially relevant subset of data, which is the road network. OSM captures the connected graph of highways, roads, paths, streets... and therefore allows applying the algorithms of network analysis: shortest path, estimation of travel times, etc.

Although there are more sophisticated tools, QGIS provides a handy utility to calculate the shortest route in a network, through its `Road graph` plugin.

> Before using the plugin you have to load the line layer and then configure the plugin, through `Vector - Road graph plugin settings`. In that settings section you can set e.g. the average speed of the segments. To see the time and speed data correctly, you'll need to use a projection that uses meters as its unit, so we'll first apply an on-the-fly reprojection (in this case, the area corresponds to ETRS89-UTM30N: EPSG:25830).

If we set an average speed of 50 km/h for the whole network, we can calculate for example the distance and estimated time of the shortest path between the RENFE train station and the Jardines de Piquío in El Sardinero.

![osm_redes.png](/img/user/Blog/Articulos/2014-12-18-como-utilizar-datos-geograficos-publicos-de-openstreetmap-con-un-software-libre-como-qgis/media/osm_redes.png)
Fig.3: The OSM transport network data used for a shortest path calculation


## Example 3. Using OSM to search for housing

OSM data can also be used for other kinds of analysis, chaining successive spatial operations on it (buffer, intersection, etc.). E.g. to find the best location to rent a home, based on a series of prior requirements such as proximity to a school, closeness to fast roads, etc.

In the following video you can see a vector analysis on OSM data along these lines:
https://vimeo.com/112687753  

---

> This post is a collaboration on the blog iNFoRMáTICa++, which belongs to the Computer Science, Multimedia and Telecommunications Studies (EIMT) of the Universitat Oberta de Catalunya (UOC). Originally published at: [http://informatica.blogs.uoc.edu/2014/12/15/como-utilizar-datos-geograficos-publicos-de-openstreetmap-con-un-software-libre-como-qgis/](http://informatica.blogs.uoc.edu/2014/12/15/como-utilizar-datos-geograficos-publicos-de-openstreetmap-con-un-software-libre-como-qgis/ "http://informatica.blogs.uoc.edu/2014/12/15/como-utilizar-datos-geograficos-publicos-de-openstreetmap-con-un-software-libre-como-qgis/")
