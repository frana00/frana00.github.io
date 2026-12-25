# frana00 · Datos y software

Abre index.html en el navegador. Las tres páginas usan rutas relativas y funcionan sin servidor ni instalación. Los enlaces a demostraciones, redes profesionales y repositorios requieren internet.

- [Portada](index.html) con tres casos de datos, CRM veterinario y presentación profesional.
- [Datos](datos/index.html) con los cinco análisis, metodología y pruebas.
- [Desarrollo](desarrollo/index.html) con cinco sitios públicos y tres aplicaciones.

Las páginas comparten estilo.css, marca.svg y paisaje.js. El paisaje es una ilustración generativa. La serie de la página de datos muestra la mediana nacional de espera quirúrgica para cinco cortes del MINSAL entre junio de 2025 y junio de 2026. Los gráficos en SVG corresponden a cortes fijos de espera.csv, grupos.csv, campanas.csv y cierres.csv de cada proyecto. Las imágenes de desarrollo/img son capturas locales de las portadas públicas.

La carpeta cordillera conserva el prototipo anterior para comparar durante la revisión.

Las capturas de administración en desarrollo/img/matitas y desarrollo/img/ceramica se generaron con los componentes locales de cada proyecto, sin conexión a las bases de datos y con formularios vacíos. Se ocultaron referencias personales y de contacto. Los archivos JPG de los sitios públicos se muestran por separado.

Las cuatro vistas de desarrollo/img/espera muestran el sistema clínico en estado vacío. Se generaron sin conexión, sin sesión de usuario y con los módulos de consulta y escritura excluidos.

Dogs Finder usa capturas de sus componentes de React Native Web con perfil de demostración, sin alertas, sesión real ni geolocalización. Las vistas presentan el frontend a tamaño móvil.

El caso de [Aerometría](datos/index.html#aerometria) incluye una vista web local del análisis y un ZIP del proyecto reproducible. La comparación semestral utiliza los resultados del notebook 06.
