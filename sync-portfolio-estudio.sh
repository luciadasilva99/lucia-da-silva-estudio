#!/bin/sh
# copia el portfolio a /portfolio-estudio/ (misma pieza, versión del estudio)
sed -e 's|<meta charset="UTF-8">|<meta charset="UTF-8">\n<base href="/portfolio/">|' \
    -e 's|<title>[^<]*</title>|<title>Portfolio del estudio — Lucía Da Silva Estudio</title>|' \
    -e 's|<meta name="description" content="[^"]*">|<meta name="description" content="Portfolio de Lucía Da Silva Estudio: proyectos seleccionados de interiorismo residencial, comercial y hospitality.">|' \
    -e 's|<meta property="og:title" content="[^"]*">|<meta property="og:title" content="Portfolio · Lucía Da Silva Estudio">|' \
    -e 's|<meta property="og:description" content="[^"]*">|<meta property="og:description" content="Diseño de Interiores · Proyectos seleccionados">|' \
    -e 's|<meta property="og:url" content="[^"]*">|<meta property="og:url" content="https://luciadasilvaestudio.com.ar/portfolio-estudio/">|' \
    portfolio/index.html > portfolio-estudio/index.html
