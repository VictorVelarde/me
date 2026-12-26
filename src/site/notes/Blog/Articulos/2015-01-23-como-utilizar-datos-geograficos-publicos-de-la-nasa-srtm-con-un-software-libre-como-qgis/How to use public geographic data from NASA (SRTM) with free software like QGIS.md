---
{"dg-publish":true,"dg-path":"Articulos/2015-01-23-como-utilizar-datos-geograficos-publicos-de-la-nasa-srtm-con-un-software-libre-como-qgis/How to use public geographic data from NASA (SRTM) with free software like QGIS.md","dg-permalink":"en/articles/nasa-srtm-data-qgis","permalink":"/en/articles/nasa-srtm-data-qgis/","title":"How to use public geographic data from NASA (SRTM) with free software like QGIS","tags":["qgis"],"dg-note-properties":{"title":"How to use public geographic data from NASA (SRTM) with free software like QGIS","date":"2015-01-23","categories":["gis","opensource"],"tags":["qgis"],"description":"How to use NASA's SRTM digital terrain model with QGIS: as a base map, in a 3D visualization and in an optimal location analysis.","lang":"en","translation":"/articulos/datos-nasa-srtm-qgis/"}}
---


If in a [previous post](https://victorvelarde.wordpress.com/2014/12/18/como-utilizar-datos-geograficos-publicos-de-openstreetmap-con-un-software-libre-como-qgis/) we showed some examples of using free vector data coming from OpenStreetMap, this time we're going to review a valuable, almost worldwide data source with the altitude of the terrain called the _Shuttle Radar Topography Mission_ (SRTM).

Within the GIS world, these data sources are called _Digital Terrain Models (DTM)_ and they hold, generally in the form of a file, a numeric data structure that represents the spatial distribution of a variable, whether in vector form (contours or TIN) or, more often, raster (regular matrices or _quadtrees_). If this variable is altitude, then we talk about _Digital Elevation Models_ (DEM).

> To go deeper into the conceptual foundations of DTMs, I recommend the great materials by A.M. Felicísimo at [http://www6.uniovi.es/~feli/CursoMDT/](http://www6.uniovi.es/~feli/CursoMDT/) (in Spanish)

The SRTM we're dealing with is a NASA-led mission carried out in the year 2000, which, by means of its Endeavour space shuttle and an airborne radar, took detailed data on the Earth's elevation, between 60º north latitude and 56º south latitude (more technical details of the mission on the [official SRTM page](http://www2.jpl.nasa.gov/srtm/mission.htm)). Although some of its data has been public for several years, since September 2014 the most detailed batches have started to be released for the first time, with the original resolution of approximately 30 meters (1 arc-second), previously only available in the USA.

In this post we'll see some possibilities of the combined use of free GIS software like [QGIS](http://www.qgis.org/) and the data from this source.

 
## How do you start working with QGIS and SRTM?
Assuming we already have QGIS correctly installed (instructions [here](http://www.qgis.org/es/site/forusers/download.html)), we'll first proceed to download the [SRTM Basic](https://lta.cr.usgs.gov/SRTMBasic) data.

For the download we'll use an interactive tool provided by the USGS (United States Geological Survey) called **EarthExplorer** (http://earthexplorer.usgs.gov/). With it you can download not only SRTM, but a wide variety of sources. First we'll have to register as users [here](https://earthexplorer.usgs.gov/register/) (a free process, although it will take us a couple of minutes).

Then we'll follow the simple steps laid out by the wizard:

- `1. Enter Search Criteria`: in our case we'll navigate on the map until we frame the area of the Bay of Santander, in Cantabria.

![srtm_01.png](/img/user/Blog/Articulos/2015-01-23-como-utilizar-datos-geograficos-publicos-de-la-nasa-srtm-con-un-software-libre-como-qgis/media/srtm_01.png)
Fig.1: Selecting the area of interest in EarthExplorer\

- `2. Select Your Data Set(s)`, where we'll enter the keyword 'SRTM' to filter the data and get to the product _'SRTM 1 Arc-Second Global'_

![srtm_02.png](/img/user/Blog/Articulos/2015-01-23-como-utilizar-datos-geograficos-publicos-de-la-nasa-srtm-con-un-software-libre-como-qgis/media/srtm_02.png)
Fig.2: SRTM dataset filter


- When we click search, the available tiles will appear in section `4. Search Results`. In our case there are two tiles and we'll proceed to download the one identified as _SRTM1N43W004V3_, in [_GeoTIFF_](http://es.wikipedia.org/wiki/GeoTIFF) format.

![srtm_03.png](/img/user/Blog/Articulos/2015-01-23-como-utilizar-datos-geograficos-publicos-de-la-nasa-srtm-con-un-software-libre-como-qgis/media/srtm_03.png)
Fig.3: Downloading the SRTM 1 Arc-Second Global tile

We can now load the downloaded file _n43\_w004\_1arc\_v3.tif_ into **QGIS**.

To do so, it's enough to use the menu option `Layer - Add Raster Layer` and it will be displayed with the default color scale, in shades of gray. We can also query the terrain altitude recorded at each point, by clicking with the `Identify` tool.

![srtm_04.png](/img/user/Blog/Articulos/2015-01-23-como-utilizar-datos-geograficos-publicos-de-la-nasa-srtm-con-un-software-libre-como-qgis/media/srtm_04.png)
Fig.4: SRTM DEM in QGIS, with single-band gray palette

Once the data is loaded, we can start to exploit it using different QGIS tools. Below we'll briefly show 3 examples.


## Example 1. Using SRTM as a base map
The SRTM DEM is a great base for topographic visualization, and it can serve as a background map on which to then display our own particular geographic information (e.g. a route recorded with a GPS). A quick way to give the raster layer an improved style is through `Raster - Terrain analysis - Relief`, which generates a layer with shaded relief and hypsometric tints displayed simultaneously.

![srtm_05.png](/img/user/Blog/Articulos/2015-01-23-como-utilizar-datos-geograficos-publicos-de-la-nasa-srtm-con-un-software-libre-como-qgis/media/srtm_05.png)
Fig.5: Shaded SRTM DEM in QGIS
 

## Example 2. Using SRTM for a 3D visualization
QGIS has a very interesting plugin for viewing a DEM in 3D in a simple web browser. The plugin is called _Qgis2threejs_, and internally uses the JavaScript library _threejs_. With a multitude of options to explore, it is a very interesting tool for visualizing / publishing results on the web.

![srtm_06.png](/img/user/Blog/Articulos/2015-01-23-como-utilizar-datos-geograficos-publicos-de-la-nasa-srtm-con-un-software-libre-como-qgis/media/srtm_06.png)
Fig.6: SRTM DEM in 3D view with Qgis2threejs

## Example 3. Using SRTM for an optimal location analysis
Knowing the altitude in every cell (every 30 meters), together with QGIS's analytical capabilities for raster data, lets you use SRTM in powerful geographic analyses. For example, it's possible to model the flow of water and study how drainage basins are configured, or to calculate the potential annual hours of sunlight at a point...

In the following video we'll show another example applied to a classic GIS problem: finding the best location, supported by QGIS's _raster calculator_:
http://vimeo.com/112688478

---

> This post is a collaboration on the blog iNFoRMáTICa++, which belongs to the Computer Science, Multimedia and Telecommunications Studies (EIMT) of the Universitat Oberta de Catalunya (UOC). Originally published at: [http://informatica.blogs.uoc.edu/2015/01/15/como-utilizar-datos-geograficos-publicos-de-la-nasa-srtm-con-un-software-libre-como-qgis/](http://informatica.blogs.uoc.edu/2015/01/15/como-utilizar-datos-geograficos-publicos-de-la-nasa-srtm-con-un-software-libre-como-qgis/)
