---
{"dg-publish":true,"dg-path":"Articulos/2015-01-07-3-lenguajes-de-programacion-para-sig/3 programming languages for GIS.md","dg-permalink":"en/articles/3-programming-languages-gis","permalink":"/en/articles/3-programming-languages-gis/","title":"3 programming languages for GIS","tags":["training"],"dg-note-properties":{"title":"3 programming languages for GIS","date":"2015-01-07","categories":["gis"],"tags":["training"],"description":"What to learn to work in GIS (SQL, Python and JavaScript) and how to combine them to build your own mix of technologies.","lang":"en","translation":"/articulos/3-lenguajes-sig/"}}
---


Over the years in the GIS world it's common, for an analyst or advanced user, to find yourself having to decide: _which technology/ies should I train in?_ Or put another way, what do I devote my valuable (and probably scarce) time-budget to? Do I learn to use a new desktop GIS, to manage a GIS server... or what?

Today this first question has a solid and clear answer: first **learn to program** (and if you already know how, learn to program better). To borrow the words of James Fee (whom I recommend following on his [blog](http://jamesfee.us)): _"GIS analysis has become programming and development"_, so the question is rather... **which programming language(s) do I invest in?**

Although the list of candidate languages is potentially long, to get the maximum return on the effort the most suitable thing today is to focus on **SQL, Python and JavaScript**.

Why these languages and not others? 

## Structured Query Language (SQL)
![sql.png](/img/user/Blog/Articulos/2015-01-07-3-lenguajes-de-programacion-para-sig/media/sql.png)
**SQL** (1974): it has been with us for forty years and is still going strong. Although strictly speaking it isn't a programming language but a 'structured query language', what matters is that every GIS carries an internal query engine that lets you apply SQL, to a greater or lesser extent. If you know the fundamentals well, it will be much easier to then apply the spatial operators available to enrich it with the "geo" component. You'll end up with a SHP, a cloud platform like CartoDB, a PostGIS or a miserable Access, but what's certain is that if you work with GIS you'll have to handle SQL fluently.

## Python
![python.png](/img/user/Blog/Articulos/2015-01-07-3-lenguajes-de-programacion-para-sig/media/python.png)
**Python** (1991): for many, the most suitable language for starting out in programming, with libraries that make work easier in practically every kind of field (interfaces, multimedia, bioinformatics...). In the GIS world the decision was made a while ago, from the moment powerful libraries like _GDAL/OGR_ created their Python wrappers and ESRI & QGIS adopted it as a geoprocessing language. Python is today the language par excellence for working with GIS, especially at the geoprocessing level and on desktop machines (building server-side web solutions is another matter, where the Java environment, with examples like Geoserver-GeoTools, is still going strong).

## JavaScript
![javascript.png](/img/user/Blog/Articulos/2015-01-07-3-lenguajes-de-programacion-para-sig/media/javascript.png)
**JavaScript** (1995): It can bring interaction to web pages and incorporate maps and other GIS functions into them through libraries (like OpenLayers, Leaflet, etc.), all the way to complete GIS applications in the web browser. Practically the whole "neogeography" revolution, which has benefited GIS so much in recent years, has come hand in hand with it (first with GoogleMaps, and more recently with libraries like those of CartoDB, Mapbox...). In fact, JavaScript libraries like [Turf](http://turfjs.org/) are now starting to appear for something unthinkable a few years ago: doing GIS calculations in the web browser (buffer, intersection, isolines...), without having to resort to a dedicated backing server like ArcGIS Server or Geoserver.

> JavaScript doesn't "travel alone": in practice you have to consider a bundle of 3 languages, since it comes with having to deal with its two 'sibling' languages: **HTML and CSS**, which support it in building web applications.

## Make your own mix
If each of these languages is already useful on its own, they are even more so in combination. Taking advantage of the synergies that arise between them lets you exploit and build more powerful GIS systems (e.g. using Python in ArcGIS or QGIS and running SQL filters against a PostGIS database, using JavaScript and running SQL queries through an API against a remote table in CartoDB, etc.).

So my advice is: 1. learn the basic fundamentals of the 3 **languages** 2. spend time going deeper into them and into new function **libraries** that enrich them. 3. improve your **general programming skills** along the way (algorithms, design, agile tools and practices...).
