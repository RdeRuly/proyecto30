# Proyecto 30 de enero

App para GitHub Pages. No necesita instalar dependencias ni un servidor propio.

## 1. Publicar
1. Descomprime el ZIP.
2. Crea un repositorio en GitHub. Sube los archivos directamente a su raíz (no la carpeta contenedora).
3. En Settings > Pages, selecciona **Deploy from a branch**, rama **main**, carpeta **/(root)** y guarda.
4. Abre la URL de GitHub Pages desde el móvil y el portátil.

En modo local se guardan los datos en cada navegador por separado. Publicar la web por sí solo no los sincroniza.
Los archivos públicos no contienen mediciones personales ni resultados registrados.

## 2. Activar sincronización opcional con Firebase
1. En https://console.firebase.google.com/ crea un proyecto de Firebase y añade una app de tipo Web.
2. Copia el objeto de configuración de la app web en `firebase-config.js`, sustituyendo `null`.
3. En Authentication > Sign-in method activa el proveedor Email/Password. En Authentication > Users crea tu propio usuario con una contraseña robusta. No publiques tu contraseña.
4. En Firestore Database crea la base de datos en modo de producción. En la pestaña Rules, pega el contenido de `firestore.rules` y pulsa Publish. No uses reglas de prueba abiertas.
5. En Authentication > Settings > Authorized domains añade el dominio de GitHub Pages (por ejemplo `tuusuario.github.io`, sin la ruta).
6. Sube el archivo `firebase-config.js` actualizado al repositorio. Abre GitHub Pages e inicia sesión en ambos dispositivos con la misma cuenta.

Las reglas adjuntas restringen los documentos de cada usuario a su UID autenticado. La configuración web de Firebase identifica el proyecto; las contraseñas o claves de servicio no deben incluirse en el código público. La sincronización requiere un proyecto Firebase real correctamente configurado.

## 3. Conservar tus mediciones y registros
Antes de abandonar la app HTML local, pulsa Exportar registros. Tras abrir la versión de GitHub Pages (y después de iniciar sesión si activas Firebase), pulsa Importar copia. No subas el JSON al repositorio: contiene datos personales. Si aún no tienes copia, puedes importar el JSON de mediciones iniciales entregado por separado. 
Se conservan los registros existentes cuando coinciden las fechas. Si hiciste una prueba en un día incorrecto, selecciónalo en el historial y pulsa Borrar registro. No se mueve ningún registro antiguo sin tu intervención.

## 4. Registro
La aplicación comienza el 29 de diciembre, pero puedes guardar actividad de la fecha real (incluido el día anterior). Puedes consultar sesiones futuras, aunque no se permite guardarlas como realizadas antes de que llegue la fecha. La sección Historial muestra todos los registros guardados, incluidos los realizados fuera del intensivo.

Fuentes de la configuración: https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site y https://firebase.google.com/docs/web/alt-setup
