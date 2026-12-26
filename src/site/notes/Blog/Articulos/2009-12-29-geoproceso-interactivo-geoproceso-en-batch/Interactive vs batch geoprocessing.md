---
{"dg-publish":true,"dg-path":"Articulos/2009-12-29-geoproceso-interactivo-geoproceso-en-batch/Interactive vs batch geoprocessing.md","dg-permalink":"en/articles/interactive-vs-batch-geoprocessing","permalink":"/en/articles/interactive-vs-batch-geoprocessing/","title":"Interactive vs batch geoprocessing","tags":["geoprocessing","python"],"dg-note-properties":{"title":"Interactive vs batch geoprocessing","date":"2009-12-29","categories":["esri","gis"],"tags":["geoprocessing","python"],"description":"How to design ESRI geoprocesses that can run interactively (by drawing geometries) or in batch with an existing layer.","lang":"en","translation":"/articulos/geoproceso-interactivo-vs-batch/"}}
---


![esrigp.gif](/img/user/Blog/Articulos/2009-12-29-geoproceso-interactivo-geoproceso-en-batch/media/esrigp.gif)

Sometimes, with geoprocesses that take vector features as an input parameter, it's useful to be able to run them in two ways:

(1) interactively (**drawing** the geometries ourselves) or (2) by supplying an **existing layer** that contains the features (e.g. a shapefile). Within ESRI's geoprocessing environment, this corresponds to defining a parameter of type **FeatureSet** (1) and a parameter of type **FeatureLayer** (2), respectively.

\[In version 9.3 of ArcGIS Desktop this comes built in 'out of the box', so there is no problem. What is described below in this post only applies to version **9.2**\]

A simple way for the same script to work with both modes is shown below:

```python
gp = arcgisscripting.create()
gp.overwriteoutput = 1
if gp.ScratchWorkspace is None:
    gp.ScratchWorkspace = gp.GetSystemEnvironment("TEMP")
# Parametros de entrada.........
fs = gp.GetParameter(0)   # (1) FeatureSet [opcional]
fLayer = gp.GetParameter(1)   #(2) FeatureLayer [opcional]
# Detección del MODO DE USO
if (str(fLayer).strip() != ""):
    gp.AddMessage("Trabajando con modo batch...")
else:
    gp.AddMessage("Trabajando con modo interactivo...")
    #Adaptación del FeatureSet a Feature Layer
    tmp = str(int(math.ceil(random.random()*1000000)))
    fLayer = "%s\\%s.shp" %(gp.ScratchWorkspace, tmp)
    fs.Save(fLayer)
# A partir de aquí, el tratamiento puede ser igual
registros = gp.SearchCursor(fLayer)
registro = registros.Next()
while registro:
    # tratamiento del registro [...]
    registro = registros.Next()
```

In the line tmp = ... you can also use `gp.CreateScratchName`
Hope it's useful.
