---
{"dg-publish":true,"dg-path":"Articulos/2017-06-05-jornadas-sig-libre-girona-2017/Girona Free GIS Conference (Jornadas SIG Libre).md","dg-permalink":"en/articles/girona-free-gis-2017","permalink":"/en/articles/girona-free-gis-2017/","title":"Girona Free GIS Conference (Jornadas SIG Libre)","dg-note-properties":{"title":"Girona Free GIS Conference (Jornadas SIG Libre)","date":"2017-06-05","categories":["gis","javascript","opensource","conference"],"coverImage":"Blog/Articulos/2017-06-05-jornadas-sig-libre-girona-2017/media/jsl11-girona2017.jpg","description":"The 11th Jornadas de SIG Libre in Girona and my Leaflet.CanvasLayer.Field plugin, for drawing rasters and vector fields in Leaflet.","lang":"en","translation":"/articulos/jornadas-sig-libre-girona-2017/"}}
---


Last week I was lucky enough to attend the Jornadas de SIG Libre (Free GIS Conference) in Girona again, in its 11th edition, this time presenting a technical development, my plugin for Leaflet, called **Leaftlet.CanvasLayer.Field,** for drawing rasters and vector fields.

<video width="640" controls>
  <source src="https://bibstream.udg.edu/streaming/4802.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>



Here is the full program of the conference, for reference: http://www.sigte.udg.edu/jornadassiglibre/programa/ (they'll post the videos of the talks later on). I was going through my notes, to take stock and share them with my colleagues, but I thought it might be more interesting to do it publicly, so here they are.

![jsl11-girona2017.jpg](/img/user/Blog/Articulos/2017-06-05-jornadas-sig-libre-girona-2017/media/jsl11-girona2017.jpg)
# Plenary talks

After the official opening by the University, the conference began with _Rosa M. Badia_ (Barcelona Supercomputing Center - BSC). Leaving aside the brutal computing figures planned for Mare Nostrum 4, what caught my attention was the importance she gave not to the hardware, but to _programming models_, and how she pointed to the progressive mixing, in approaches and tools, between Supercomputing and BigData. Although there was no reference to geospatial topics, Rosa cited [PyCOMPSs](https://pypi.python.org/pypi/pycompss), a free Python framework to support the development of parallel models in these environments, which looks interesting.

Next, _Lluís Sanz_ (Municipal Institute of Informatics of Barcelona City Council) gave a general overview of the [Barcelona Digital City](http://ajuntament.barcelona.cat/estrategiadigital/es) strategy. In the GIS area, towards the end, he mentioned that they are in the process of migrating diverse databases and tools to QGIS, in a project called _QVista_ that will be released this year, which is great news. If this comes true, we could have code that's also applicable to other city councils.

The block of plenary talks ended with _David Comas_, from Nexus Geographics, a true reference in GIS. With a very clear vision, he threw out some key ideas: (1) the generalist side of GIS is already solved, you have to specialize and (2) GIS, with high-value interfaces, must answer concrete and simple questions and thus give the expert user time to solve the complex matters themselves.

# Communications

- Frederic Bartumeus (CREAF) presented [Mosquito Alert](http://www.mosquitoalert.com/), a citizen science platform for fighting the tiger mosquito and the diseases it transmits. A very interesting case of how to link citizens, scientists and public managers thanks to a geospatial-based application. I think many more initiatives of this kind will be developed in the future, and I hope some of its code can be reused for that ([github](https://github.com/MoveLab))

- After him, _María Arias de Reyna_ spoke about the small number of women, and in general the little diversity, in the tech field, and how this clearly means a loss of richness and variety of approaches. She presented how to fight this situation thanks to initiatives like [@pingmujeres](https://twitter.com/pingmujeres?lang=es) and drew attention to educational aspects, pointing out the need to awaken more [STEM](https://es.wikipedia.org/wiki/Educaci%C3%B3n_STEM) vocations in girls and teenagers.

- _Ramiro Aznar_ (Carto) then showed 3 typical cases in which representation with maps is usually difficult and the results generally poor, along with proposals to improve them: \* many points, of different categories, producing a "clogged" look because they are close together and/or overlapping. When this happens, he advises reducing the categories and playing with the visual ordering (less abundant categories on top) and transparency (the scarcest records, on top, more transparent). \* points in the same place. To make the hidden visible you can use several alternatives, such as heat maps, clusters, [stacking chips](https://carto.com/blog/stacking-chips-a-map-hack) or point aggregation. \* many fields for a single record. Here it's best to think not of a static map, but of interactive visualizations, in which with controls like those of _Builder_ you can quickly and easily apply filtering and dynamic styles. The truth is that Carto shines especially at this.

- _Santiago Higuera_ then presented the state of OpenStreetMap Spain and how the project keeps its momentum, with about 100-110 active users a day and approx. 30,000 nodes/day modified in Spain.

After the lunch break, the sessions continued. From here on there was a double 'track', so I'll only cover the block I attended (called "Research"):

- _Víctor Olaya_ (Boundless) presented some interesting advice for GIS professionals, both developers and users / analysts. Basically, it focused on each of us building a public "portfolio", losing the fear of embarrassment, in which our skills and interests are shown, whether through forums, mailing lists, blogs or github repositories.

- _Iván Sánchez_ then showed the possibilities that open up when applying [WebGL](https://gitlab.com/IvanSanchez/Leaflet.TileLayer.GL) to tiled maps in Leaflet. An innovative piece of work that shows great pixel-by-pixel drawing speed, opening the door to raster visualizations and analysis in the browser. I think the future of map rendering on the web clearly goes through work with WebGL like this.

- _Eduard Suñé_ (IDESCAT) explained in detail how to create useful population grids, using quadtrees, while protecting the necessary statistical confidentiality. A field I don't know professionally, but which made me reflect on the effort needed to find a balance between geographic data of the highest quality and people's right to privacy.

- _Santiago Higuera_ then gave an overview of the options for linear referencing, using the Spanish road network as an example; some aspects of ISO19148 and the options present in free desktop GIS and PostGIS were reviewed.

- _Jose Gómez Castaño_ (INSPIDE), author of the app [Comobity](https://play.google.com/store/apps/details?id=com.inspide.comobity&hl=es), described the architecture of his _Singularity_ platform for the DGT (Spain's traffic authority), where Big Data technologies such as Spark, Hadoop, Flume or Kafka are used to exploit data in real time and contribute to greater safety on public roads. I think this is a very clear line of future for the geo sector: geographic applications in a very clear vertical market, with large volumes of data and geographic products (not just maps) in real time.

- _César Díaz_ (Tracasa Instrumental) showed how they use very well-proven GIS technologies to create thematic maps at the Pamplona City Council (OpenLayers + Geoserver + PostGIS, with parameterized views, WMS & SLD); without a doubt a 'classic stack', but a very effective one.

In the afternoon, I continued with the talks of the "Technical developments" track:

- _Roger Veciana_ (Meteocat) presented something novel: how to apply D3js as a rendering tool for meteorological raster data, making it possible to eliminate the process of automatically generating tiles on the server every day. This gives the web client more flexibility and the ability to change styles on the fly. A very interesting development, as is the blog of its author [geoexamples](http://geoexamples.com).

- After Roger, we presented the work we've done at IHCantabria: [Leaflet.CanvasLayer.Field](https://github.com/IHCantabria/Leaflet.CanvasLayer.Field/), a plugin to create wind / current animations that also renders rasters, this time on Leaflet.

- Here is the [full presentation](https://victorvelarde.github.io/presentacion-jsl11/).

[![pluginleaflet.png\|pluginLeaflet](/img/user/Blog/Articulos/2017-06-05-jornadas-sig-libre-girona-2017/media/pluginleaflet.png)](http://victorvelarde.github.io/presentacion-jsl11)

- And after us, Roger himself, this time in a personal capacity, presented an extension called [d3-composite-projections](https://github.com/rveciana/d3-composite-projections), which lets you display disjoint areas on a single map (e.g. the Canary Islands 'close' to the Peninsula). Very practical, e.g. for election maps.

- _Ernesto Martínez_ (Carto) reviewed the platform's news for 2017, the main one being the migration to Builder for all _free_ users. Another aspect that personally caught my attention was the growing importance of data pre-loaded into the platform to enrich analyses (_Data Observatory_).

- _Josep Lluís Sala_ (Giswater Association) told us about the state of the application and of the network of partners of this project. It's a market in which the solution, based on QGIS, PostGIS and free hydraulic models, seems to be becoming a standard, which is great news.

- _Ivan Sánchez_ then gave an eye-catching talk, called "Quaternary Fractal Myriahedral Indexes For Geographic Phenomena" (in Spanish, "Índices Miriahédricos Fractales Cuaternarios Para Fenómenos Geográficos"), which hid a curious use of words as geographic indexes (basically a _what3words_, but with swear words).

- And finally _María Arias de Reyna_ showed the state of GeoNetwork, a long-established 'geographic' CMS for working with metadata, which has clearly been given a good boost on the visual side.

# Workshops

Besides the talks, I had the chance to attend two workshops:

- The first on Docker, given by _Joana Simoes_ and _Jorge de Jesús_. _Docker_ seems a very interesting tool to make managing services in production easier, not just for "systems" people, but also for developers. I liked the initiative they presented, [geocontainers](https://hub.docker.com/u/geocontainers/), with some GIS services packaged and ready to use, and a visual tool for managing containers called [portainer](http://portainer.io/).
- The second workshop, on developing plugins for QGIS, was given by _Luigi Pirelli_. It focused on the tools needed to start down this path: the basic console, [IPyConsole](https://github.com/elpaso/qgis-ipythonconsole), [Plugin Builder](https://github.com/g-sherman/Qgis-Plugin-Builder), [Remote Debug](https://github.com/sourcepole/qgis-remote-debug) and [Plugin Reloader](https://github.com/borysiasty/plugin_reloader). There are documents that help with the change from v2 to v3, to help in the process of [migrating plugins](http://slides.com/luigipirelli/desdarrolloplugindeqgis-xi-girona#/18). As an interesting piece of advice: QGIS 3 is expected to be released by the end of 2017, and it seems good to let the APIs mature a bit more.
    

# Summary

By way of summary, I'd say I get the feeling that the Free GIS market, and with it the Jornadas, has matured, with consolidated companies, technologies and users. Perhaps I missed a few more presentations on JavaScript or new trends like BigData, drones... but I think the content in general was good, the organization and atmosphere unbeatable, and I hope to be able to repeat next year.

Greetings!
