---
{"dg-publish":true,"dg-path":"Articulos/2009-02-02-shp2geojson/How to convert a shapefile to GeoJSON.md","dg-permalink":"en/articles/shp-to-geojson","permalink":"/en/articles/shp-to-geojson/","title":"How to convert a shapefile to GeoJSON","tags":["geojson","ogr2ogr","openlayers","shapefile"],"dg-note-properties":{"title":"How to convert a shapefile to GeoJSON","date":"2009-02-02","categories":["gis","opensource"],"tags":["geojson","ogr2ogr","openlayers","shapefile"],"description":"How to quickly convert a shapefile to GeoJSON so you can publish it in an OpenLayers viewer, without setting up a server like Geoserver.","lang":"en","translation":"/articulos/shp2geojson/"}}
---


Recently we needed to publish a geographic layer inside a website with a simple map viewer built with [Openlayers](http://openlayers.org/). The layer was in the ubiquitous ESRI Shapefile format.

Openlayers accepts a large number of data sources (WMS, WFS, KML, GeoJSON...) but not .shp files directly. One option would have been to use [Geoserver](http://geoserver.org/) as the data server, but we were looking for something quicker, for a static layer, and we didn't want to increase the infrastructure in the deployment.

Quick solution: generate a file with the contents of the .shp in GeoJSON format and then host it directly on the website.  How do you convert it? Using the free, open tool for converting between formats called [ogr2ogr](http://www.gdal.org/ogr2ogr.html).

1. We download and install [FWTools](http://fwtools.maptools.org/), which includes ogr2ogr and other utilities.
2. From the command line, in the path where we installed the software (or we add it to the PATH and type it from any directory): 
	```shell
	ogr2ogr c:\\ficheroSalida.geojson -f “GeoJSON” C:\\ficheroOriginal.shp
	```
3. And with that we already have a GeoJSON file ready to be consumed from OpenLayers.
