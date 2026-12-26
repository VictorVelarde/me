---
{"dg-publish":true,"dg-path":"Articulos/2009-10-03-conferenciaesri2009/ESRI Spain Users Conference 2009.md","dg-permalink":"en/articles/esri-spain-2009","permalink":"/en/articles/esri-spain-2009/","title":"ESRI Spain Users Conference 2009","tags":["conference"],"dg-note-properties":{"title":"ESRI Spain Users Conference 2009","date":"2009-10-03","categories":["esri","gis"],"tags":["conference"],"description":"Report on the ESRI Spain 2009 users conference in Madrid and on the Geolics poster, about geoprocessing with ArcGIS Server at IHCantabria.","lang":"en","translation":"/articulos/esri-espana-2009/"}}
---


On September 30th and October 1st the ESRI Spain 2009 users conference was held at IFEMA in Madrid. Although there were thematic talks on a variety of topics such as utilities, local government or defense, I mostly attended technical talks. 

## Geolics
As a result of the work we have been doing with ArcGIS Server and geoprocessing at IHCantabria, I presented the Geolics poster.

![presion-contaminacion-atmosferica.png](/img/user/Blog/Articulos/2009-10-03-conferenciaesri2009/media/presion-contaminacion-atmosferica.png)

[poster-geolics.pdf](/img/docs/poster-geolics.pdf)

## Conference
Some interesting topics were presented at the conference, about version 9.3.1 and some advances of the upcoming v9.4 (expected for May 2010). Some things I find interesting:

### ArcGIS Desktop
The most notable thing since 9.3.1 is perhaps the new map format 'Map Service Definition' (MSD). It seems to be gradually replacing the MXD and is used in a new internal drawing engine that produces much faster maps, both on desktop and on server. Another novelty is 'Map Service Publishing': a toolbar that looks useful for advising (warnings, infos...) on how to build faster map documents for publishing.

On the other hand, for 9.4 some details were shown, such as the integration into ArcMap of a window with ArcCatalog functions (quite practical, to be honest), a faster way of editing features using 'templates' and a new type of layer called 'Query Layer' that lets you draw directly the result of complex SQL queries against standard databases (SQL Server and Oracle). Some more details about what's new in [What's new in Desktop 9.4](http://www.esri.com/software/arcgis/whats-new/whats-coming.html) and http://www.unmundoparatodos.com/2009/08/16/arcgis94\_novedades/

### ArcGIS Explorer (900)
The new version of the free viewer brings quite a few aesthetic improvements (e.g. a 'ribbon'-style toolbar like the one in MS Office) and some functional ones (it reads .csv, has a 2D/3D view, links to photos/videos, generation of 'presentations')...

### ArcGIS Server
There is a very important performance improvement in map services in 9.3.1, and advances in the caching system planned for v.9.4 (you can mix image formats in the same cache, and it costs much less to move it over the network...). There is also progress in the APIs for RIA environments: Flex and Silverlight.

My personal impressions:
- a) The desktop is 'hitting the ceiling' in terms of functionality. The improvements that appear focus on **usability** (which doesn't seem bad to me, to be honest, because it badly needs it) and on being a good tool for the ArcGIS Server administrator.
- b) There is a significant investment by ESRI in **ArcGIS Explorer**, aimed at being something like Google Earth, for users who aren't GIS experts. Although I've barely used it so far, I think it can be a useful tool for occasional use or for distributing to certain users as a viewer.
- c) The main focus of development at ESRI is on **ArcGIS Server** and the product is maturing. The current goal is to gain performance in map services, and to gradually move functionality from desktop to web. I think the next goal will be geoprocessing: first making it run faster (right now it isn't very fast and it seems you need to resort to more complex development such as Server Object Extensions -SOE-).
- d) The Server **Javascript API** still seems to me the most interesting one and the way forward (especially to leave behind the 'hell' of the ADF for .NET. Besides, however many Silverlight and Flex demos I see, I don't see designs or "effects" that couldn't be achieved with some js library, and at least you stay within web standards, without proprietary plugins.
- d) ESRI is establishing **alliances with Microsoft** on several fronts (use of the Virtual Earth services, the MapIt software, SharePoint integration...) apparently to position itself against strong competitors like Google or the growing free software ecosystem.
