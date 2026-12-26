---
{"dg-publish":true,"dg-path":"Articulos/2010-05-10-convertir-rasters-de-un-directorio-a-otro-formato-con-gdal/Converting the rasters in a directory to another format with gdal.md","dg-permalink":"en/articles/convert-rasters-gdal","permalink":"/en/articles/convert-rasters-gdal/","title":"Converting the rasters in a directory to another format with gdal","tags":["gdal","python","raster"],"dg-note-properties":{"title":"Converting the rasters in a directory to another format with gdal","date":"2010-05-10","categories":["gis"],"tags":["gdal","python","raster"],"description":"Python script using gdal_translate to convert all the .ecw files in a folder to .tif format in one go.","lang":"en","translation":"/articulos/convertir-rasters-gdal/"}}
---


![gdal.png](/img/user/Blog/Articulos/2010-05-10-convertir-rasters-de-un-directorio-a-otro-formato-con-gdal/media/gdal.png)

If you have command-line access to the **gdal\_translate** utility (distributed e.g. in FWTools), we can convert all the .ecw files in a folder to .tif format with the following Python code:

```python
import os

directorio_actual = os.getcwd()
directorio_salida = os.path.join(directorio_actual, "resultados")

os.makedirs(directorio_salida, exist_ok=True)

for root, dirs, files in os.walk(directorio_actual):
    for fichero in files:
        nombre_fichero, extension = os.path.splitext(fichero)
        if extension == ".ecw":
            comando = f"gdal_translate {fichero} {os.path.join(directorio_salida, nombre_fichero + '.tif')}"
            print(comando)
            os.system(comando)
```

We copy the code to a file called e.g. `ejecutar.py` inside the folder we're interested in, create a folder inside it for the converted files ('resultados') and run it... It couldn't be easier.

Other variants can be introduced easily, e.g. with other raster formats, by looking at the options available in the [gdal\_translate](http://www.gdal.org/gdal_translate.html) tool
