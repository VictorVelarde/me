---
{"dg-publish":true,"dg-path":"Articulos/2009-11-09-descarga-de-ficheros-desde-web-coverage-service-wcs/Downloading files from a Web Coverage Service (WCS).md","dg-permalink":"en/articles/download-files-wcs","permalink":"/en/articles/download-files-wcs/","title":"Downloading files from a Web Coverage Service (WCS)","tags":["ogc","python","wcs"],"dg-note-properties":{"title":"Downloading files from a Web Coverage Service (WCS)","date":"2009-11-09","categories":["gis","opensource"],"tags":["ogc","python","wcs"],"description":"Python script to download raster files (GeoTIFF or AsciiGrid) from an OGC WCS service, given a bounding box and a known coverage.","lang":"en","translation":"/articulos/descargar-ficheros-wcs/"}}
---


This script makes requests to an OGC-WCS service in order to download its data to local files, given a bounding box and a known 'coverage'. It is written in python and uses the urllib2 library. The generated raster files, in Geotiff or AsciiGrid, can then be loaded into any GIS program or manipulated with standard libraries like gdal.

The result in this case is a digital terrain model like this one:
![dem2d.jpg](/img/user/Blog/Articulos/2009-11-09-descarga-de-ficheros-desde-web-coverage-service-wcs/media/dem2d.jpg)


**UtilidadesWCS.py**
```python
import os
import time
import urllib2

class ServicioWCS:
    """
    Utilidad para generar peticiones a un servicio OGC-WCS y guardar los resultados en disco.
    
    @author: VictorVelarde (victor.velarde@gmail.com)
    """
    
    # Class constants (in same units as projection system)
    ANCHURA_PETICION = 10000
    SEGUNDOS_ESPERA_ENTRE_PETICIONES = 5
    
    def __init__(self, url):
        """
        Constructor with service URL.
        
        Args:
            url (str): Base URL for the WCS service, 
                      e.g.: http://www.idee.es/wcs/IDEE-WCS-UTM30N/wcsServlet?
        """
        self.url = url
    
    def ExtraerFicheros(self, xmin, ymin, xmax, ymax, directorioSalida, formatoWCS):
        """
        Extract files from WCS service based on given coordinates.
        
        Args:
            xmin (float): Minimum X coordinate
            ymin (float): Minimum Y coordinate
            xmax (float): Maximum X coordinate
            ymax (float): Maximum Y coordinate
            directorioSalida (str): Output directory path
            formatoWCS (str): WCS format type
        """
        if not os.path.isdir(directorioSalida):
            os.mkdir(directorioSalida)
            
        print('Inicio de la extraccion')
        i = 1
        
        for x in range(xmin, xmax, ServicioWCS.ANCHURA_PETICION):
            for y in range(ymin, ymax, ServicioWCS.ANCHURA_PETICION):
                url = (
                    f'{self.url}?REQUEST=GetCoverage&SERVICE=WCS&VERSION=1.0.0'
                    f'&FORMAT={formatoWCS}&COVERAGE=MDT25_peninsula_zip'
                    f'&BBOX={x},{y},{x + ServicioWCS.ANCHURA_PETICION},'
                    f'{y + ServicioWCS.ANCHURA_PETICION}&CRS=EPSG:23030'
                    f'&RESX=25&RESY=25'
                )
                
                print(url)
                peticion = urllib2.Request(url)
                respuesta = urllib2.urlopen(peticion)
                
                extension = {
                    FormatoWCS.ASCII_GRID: '.asc',
                    FormatoWCS.GEOTIFF: '.tif'
                }
                
                with open(f'{directorioSalida}/{i:03d}{extension[formatoWCS]}', 'wb') as fileHandle:
                    fileHandle.write(respuesta.read())
                
                time.sleep(ServicioWCS.SEGUNDOS_ESPERA_ENTRE_PETICIONES)
                i += 1
                
        print('Fin de la extraccion')


class FormatoWCS:
    """Available WCS format types."""
    ASCII_GRID = 'AsciiGrid'
    GEOTIFF = 'Geotiff'
```

And to run it:

```python
from UtilidadesWCS import ServicioWCS, FormatoWCS

# Initialize WCS service with IDEE's URL
servicio = ServicioWCS("http://www.idee.es/wcs/IDEE-WCS-UTM30N/wcsServlet")

# Extract data in ASCII Grid format
servicio.ExtraerFicheros(
    xmin=333850.0,
    ymin=4728100.0,
    xmax=503850.0,
    ymax=4888100.0,
    directorioSalida="extraccion",
    formatoWCS=FormatoWCS.ASCII_GRID
)

# Extract same area in GeoTIFF format
servicio.ExtraerFicheros(
    xmin=333850.0,
    ymin=4728100.0,
    xmax=503850.0,
    ymax=4888100.0,
    directorioSalida="extraccion",
    formatoWCS=FormatoWCS.GEOTIFF
)
```

