# Documentación técnica de la prueba

> **Nota:** La primera parte de la documentación y análisis de la interfaz se encuentra en el archivo `prueba-interfaz.pdf`. Este README complementa y amplía la información técnica sobre el flujo de eventos y las modificaciones realizadas en el código fuente.

---

## Cascada de eventos: Botón lateral "Alimentos" y flujo del modal para agregar un nuevo alimento desde el código

### 1. Marcado del botón lateral "Alimentos"
- **Archivo:** `index.html`
- **Línea:** ~6510
- **Marcado:**
  ```html
  <button type="button" class="botonrojo crearAlimento nuevo">NUEVO ALIMENTO</button>
  ```
  Este botón se muestra dentro de la vista de la pestaña "Alimentos".

---

### 2. Cascada de eventos (JS, `script2.js`)
**a. Navegación lateral**
- **Función:** `poderNavegarPorMenu`  
  **Línea:** ~21667  
  Asocia los eventos de clic del menú lateral, llama a `navegarEnMenu`.

- **Función:** `navegarEnMenu`  
  **Línea:** ~21677  
  Gestiona la lógica de pestañas, muestra/oculta vistas, llama a `accionesNutricion` para "vistaNutricion".

- **Función:** `accionesNutricion`  
  **Línea:** Múltiples  
  Dispara `cargarAlimentos`.

**b. Listado de alimentos y modal**
- **Función:** `cargarAlimentos`  
  **Línea:** 2809  
  Filtra y muestra la lista de alimentos, llama a `pintarAlimentosDeAPocos`.

- **Función:** `pintarAlimentosDeAPocos`  
  **Línea:** 3019  
  Renderiza los alimentos y asocia el clic al botón "Nuevo Alimento".

- **Manejador de clic del botón:**  
  **Marcado:** `<button type="button" class="botonrojo crearAlimento nuevo">NUEVO ALIMENTO</button>`  
  **Evento:** Al hacer clic, llama a `resetearDatosModalAlimento` (línea 3281), luego a `lanzarModalCrearEditarAlimento` (línea 3309).

- **Función:** `lanzarModalCrearEditarAlimento`  
  **Línea:** 3309  
  Prepara los datos del modal, llama a `recuperarConfigurarAlimentoHtml` (línea 3360), luego a `generarPopUp`.

- **Función:** `recuperarConfigurarAlimentoHtml`  
  **Línea:** 3360  
  Genera el HTML del modal.

- **Función:** `generarPopUp`  
  **Línea:** 3356  
  Renderiza la interfaz del modal.

---

### 3. Marcado del modal
- **Archivo:** `index.html`
- **Línea:** El HTML del modal se genera dinámicamente por JS (`recuperarConfigurarAlimentoHtml` + `generarPopUp`).

---

### Diagrama Mermaid: Cascada de eventos

```mermaid
flowchart TD
    A[Botón lateral Alimentos index.html ~6510] -->|Click| B[poderNavegarPorMenu script2.js 21667]
    B --> C[navegarEnMenu script2.js 21677]
    C --> D[accionesNutricion script2.js]
    D --> E[cargarAlimentos script2.js 2809]
    E --> F[pintarAlimentosDeAPocos script2.js 3019]
    F -->|Click NUEVO ALIMENTO| G[resetearDatosModalAlimento script2.js 3281]
    G --> H[lanzarModalCrearEditarAlimento script2.js 3309]
    H --> I[recuperarConfigurarAlimentoHtml script2.js 3360]
    I --> J[generarPopUp script2.js 3356]
    J --> K[Modal UI mostrado index.html dinamico]
```

---

## Tabla resumen

| Paso | Archivo      | Línea  | Descripción                                         |
|------|--------------|--------|-----------------------------------------------------|
| 1    | index.html   | ~6510  | Marcado del botón lateral "Alimentos"               |
| 2    | script2.js   | 21667  | `poderNavegarPorMenu` (manejador de clic lateral)   |
| 3    | script2.js   | 21677  | `navegarEnMenu` (lógica de pestañas, llama acciones)|
| 4    | script2.js   | 2809   | `cargarAlimentos` (muestra lista de alimentos)      |
| 5    | script2.js   | 3019   | `pintarAlimentosDeAPocos` (renderiza, asocia botón) |
| 6    | script2.js   | 3281   | `resetearDatosModalAlimento` (reinicia datos modal) |
| 7    | script2.js   | 3309   | `lanzarModalCrearEditarAlimento` (lógica modal)     |
| 8    | script2.js   | 3360   | `recuperarConfigurarAlimentoHtml` (HTML modal)      |
| 9    | script2.js   | 3356   | `generarPopUp` (renderiza modal)                    |
| 10   | index.html   |dinámico| Modal UI mostrado                                   |

---

## Cambios realizados en el flujo de agregar y visualizar alimentos (Demo)

Después de un análisis extenso y profundo del código, se encontró que el archivo `script2.js`, contenía las funciones clave para toda la cascada de eventos que sucedían cuando se agregaba un nuevo alimento. Se intentaron los siguientes cambios para adaptar el flujo de funciones y mostrar el modal de micronutrientes, así como para visualizar estos datos en la tarjeta de detalles del alimento:

1. **Intento de cambio de ícono SVG para micronutrientes:**
   - Se preparó una función para renderizar el ícono SVG personalizado:
     ```js
     // Función para renderizar el ícono
     
    function svg(iconName) {
        switch (iconName) {
            case 'micronutriente':
                return `<svg height="800px" width="800px" version="1.1" id="_x32_" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
     viewBox="0 0 512 512"  xml:space="preserve">
<style type="text/css">
    .st0{fill:#000000;}
</style>
<g>
    <path class="st0" d="M452.762,145.38c-42.12-1.683-121.506,53.426-147.52,70.052c-22.621,19.972-29.251,6.016-17.532-5.69
        c16.207-16.173,30.217-37.233,96.573-69.491c33.279-16.18,44.181-23.736,33.042-35.165c-11.144-11.442-40.024,1.304-32.698-7.671
        c7.313-8.996,17.532-42.633,6.238-50.926c-11.28-8.272-40.301,11.564-46.688,21.242c-6.366,9.679-2.872-21.694-17.126-28.893
        c-14.247-7.191-18.18,5.461-23.641,42.059c-10.875,72.979-26.764,92.666-37.328,112.983c-7.657,14.687-22.952,12.53-10.685-15.031
        c8.056-29.799,36.834-122.059,22.587-161.732c-14.241-39.672-50.128-1.075-40.41,22.29c-27.866-25.974-35.253,15.612-10.713,61.043
        c5.833,10.814,17.998,54.785-4.947,102.318c-11.821-6.941-29.501-12.497-47.702-5.853c-19.681,7.279-35.05,16.166-47.155,25.831
        c-6.319,5.056-11.773,10.334-16.518,15.781c-23.898,27.095-29.44,57.11-36.888,75.256c-1.939,4.663-4.028,10.685-6.15,17.627
        c-2.176,6.9-4.44,14.68-6.712,22.985c-9.151,33.279-18.322,73.676-21.836,91.268c-7.023,34.942,6.002,48.791,17.139,56.961
        c11.185,8.212,28.305,16.485,59.53-0.696c23.344-12.909,91.572-52.98,115.355-72.695c4.319-3.602,9.665-7.326,15.47-11.564
        c5.813-4.238,12.05-8.935,18.33-14.443c22.215-19.505,44.83-49.425,47.58-104.926c0.831-19.37-9.712-34.53-19.891-43.748
        c38.463-36.145,84.056-37.74,96.127-35.408c50.689,9.78,88.159-9.726,55.014-28.528C468.82,192.879,494.874,147.069,452.762,145.38
        z M244.328,381.361c-1.466,1.291-2.933,2.419-4.4,3.623l-38.862-28.528c-5.447-3.988-12.862-3.163-16.544,1.859
        c-3.643,4.961-2.211,12.286,3.23,16.281l33.468,24.554c-3.561,2.602-7.008,5.136-10.138,7.752
        c-21.641,17.944-87.49,56.772-111.26,69.917c-18.356,10.09-23.553,6.272-27.352,3.487c-3.778-2.778-8.941-6.562-4.812-27.128
        c3.184-15.944,10.807-49.642,18.843-79.927l14.233,10.442c5.447,4.002,12.855,3.163,16.491-1.798
        c3.684-5.022,2.258-12.334-3.19-16.329l-21.08-15.484c0.879-2.967,1.744-5.9,2.609-8.617c1.899-6.19,3.73-11.469,5.339-15.349
        c2.062-5.035,3.866-10.401,5.766-16.072c5.508-16.443,11.746-35.084,26.75-52.102c0.467-0.527,1.007-1.02,1.48-1.541l52.129,38.253
        c5.447,3.988,12.794,3.116,16.471-1.899c3.649-4.968,2.278-12.24-3.17-16.241l-48.054-35.266
        c9.726-6.819,21.073-12.747,33.996-17.518c11.476-4.19,22.607,3.346,24.723,4.9l60.022,44.045
        c2.981,2.19,12.659,10.246,12.159,22.06C280.763,343.419,261.15,366.601,244.328,381.361z"/>
</g>
</svg>`;
            //
            default:
                return '';
        }
    }
     ```
   - Sin embargo, no se logró encontrar la función original donde se almacenan los íconos SVG en el proyecto, por lo que no fue posible integrar el nuevo ícono de micronutrientes en el flujo normal. Al intentar usar la función anterior, los demás íconos dejaban de mostrarse y se rompía el flujo de ejecución, por lo que la funcionalidad no pudo ser implementada. 

   Se deja evidencia del ícono que se quería utilizar en esta parte del modal, llamado 'zanahoria.svg'.

2. **Intento de persistencia simulada con localStorage:**
   - Se propuso almacenar los valores de micronutrientes localmente (usando `localStorage`) para esta demo, sin afectar el backend.
   - No obstante, el archivo era demasiado grande y complejo para adaptar esta funcionalidad mediante los medios disponibles, por lo que no se logró implementar la persistencia simulada.

3. **Motivo de la solución y uso de Puppeteer:**
   - Debido a la falta de acceso al backend, se utilizó **Puppeteer** para modificar el flujo del portal web en producción en tiempo real y lograr los objetivos clave del ejercicio:
     a. Modificar el flujo de creación de alimento para agregar un nuevo paso después del primero (primer modal), donde se rellenan los campos de Micronutrientes: Hierro, Vitamina C y Vitamina D, manteniendo la misma estructura y estilo que el código original.
     b. Adaptar la pantalla de detalles de un alimento para mostrar estos nuevos datos de micronutrientes.
   - Aunque no hay persistencia de datos (los valores no se guardan tras rellenar el apartado de micronutrientes), sí se logra visualizar la sección donde irían estos valores una vez guardados, cumpliendo el objetivo principal del ejercicio.
   - Por este motivo se recomienda al usuario instalar y ejecutar Puppeteer, ya que permite ver correctamente el flujo y las modificaciones en la demo.

---

## Ejecutar la demo con Puppeteer 

Sigue estos pasos desde la carpeta `demo` para instalar dependencias y ejecutar la demo localmente.

Requisitos previos
- Node.js (LTS recomendado)
- Conexión a Internet la primera vez (para descargar dependencias y Chromium)

¿Por qué instalar estas dependencias?
- puppeteer: permite controlar un navegador Chromium desde Node para interceptar/inyectar scripts y automatizar la demo.
- axios: requerido por `login-traineeks.js` para realizar peticiones HTTP; el script falla si no está instalado.

## Instalación de dependencias

Ejecuta los siguientes comandos para instalar las dependencias necesarias:

```powershell
npm install puppeteer
npm install axios
```

Esto instalará las dependencias necesarias para ejecutar la demo.

## Ejecución de la demo

Una vez instaladas las dependencias, ejecuta el siguiente comando para iniciar la demo:

```powershell
node login-traineeks.js
```

Este comando abrirá una ventana del navegador y ejecutará el flujo de la demo. Al completar el login, se podrá interactuar en la página y ver el resultado del modal que se pidió modificar.

Problemas comunes y soluciones rápidas
- "Cannot find module 'axios'": ejecutar `npm install axios --save`.
- "Error ENOENT" al leer `script20.js`: confirmar que `script20.js` existe en la carpeta `demo` o actualizar la ruta en `login-traineeks.js`.
- Puppeteer tarda en arrancar: la descarga inicial de Chromium puede tardar varios minutos; espera a que termine.

---
## Resumen

Se documentan los intentos de mejora en la demo: cambio de ícono SVG y persistencia local de micronutrientes, que no pudieron ser implementados por limitaciones técnicas. Se incluye la guía de Puppeteer para simular el flujo y visualizar la demo correctamente.

---

## Motivo de la solución y uso de Puppeteer

El uso de Puppeteer en esta demo fue fundamental para poder mostrar los cambios realizados en el archivo `script20.js`, específicamente en el flujo de añadir alimento. Gracias a Puppeteer, es posible visualizar correctamente el nuevo paso de micronutrientes en el proceso de creación de alimentos, así como la adaptación de la pantalla de detalles para mostrar estos datos.

### Modificaciones en la función de añadir alimento (`script20.js`)

**Ubicación:**
- Función principal modificada: `lanzarModalCrearEditarAlimento(datosAlimento)`
- Líneas relevantes: 3326–3426

**Fragmento de código añadido:**
```javascript
let pasoMicronutrientes = function() {
    let datosPopUpMicro = {
        id: 'crearEditarAlimentoMicronutrientes',
        clases: ['estandar', 'configurar', 'micronutrientes'],
        cabecera: {
            clase: 'cabeceraSinSubtitulo',
            icono: svg('alimento'),
            titulo: 'MICRONUTRIENTES'
        },
        pasosPopUp: {
            pasoActual: 2,
            pasosTotales: 3
        },
        botonCerrar: { opcionesCerrar: datosConfirmCerrarModalRutina },
        botonAtras: function() {
            $('#crearEditarAlimentoMicronutrientes').remove();
            lanzarModalCrearEditarAlimento(datosAlimento);
        },
        botonSiguiente: {
            texto: 'SIGUIENTE',
            accion: function () {
                // Guardar micronutrientes en variables globales
                let hierro = $('#crearEditarAlimentoMicronutrientes input[name="hierro"]').val();
                let vitaminaC = $('#crearEditarAlimentoMicronutrientes input[name="vitaminaC"]').val();
                let vitaminaD = $('#crearEditarAlimentoMicronutrientes input[name="vitaminaD"]').val();
                valoresAlimento.hierro = hierro;
                valoresAlimento.vitaminaC = vitaminaC;
                valoresAlimento.vitaminaD = vitaminaD;
                $('#crearEditarAlimentoMicronutrientes').remove();
                lanzarModalPorcionesAlimento(datosAlimento);
            }
        },
        contenido: {
            contenidoScrolleable:
                '<p class="pregunta">Micronutrientes</p>'+
                '<div class="zonaValoresNutri">'+
                '<div class="zonaValor micronutriente">'+
                '<div class="cabeceraValor">Hierro (mg)</div>'+
                '<input type="text" name="hierro" placeholder="mg" maxlength="6" value="'+(valoresAlimento.hierro||'')+'">'+
                '</div>'+
                '<div class="zonaValor micronutriente">'+
                '<div class="cabeceraValor">Vitamina C (mg)</div>'+
                '<input type="text" name="vitaminaC" placeholder="mg" maxlength="6" value="'+(valoresAlimento.vitaminaC||'')+'">'+
                '</div>'+
                '<div class="zonaValor micronutriente">'+
                '<div class="cabeceraValor">Vitamina D (µg)</div>'+
                '<input type="text" name="vitaminaD" placeholder="µg" maxlength="6" value="'+(valoresAlimento.vitaminaD||'')+'">'+
                '</div>'+
                '</div>'
        }
    };
    generarPopUp(datosPopUpMicro);
};
```

**Cambios en la cascada de eventos:**
- Se añadió un nuevo paso en el flujo de creación de alimento, justo después del primer modal, para rellenar los campos de micronutrientes (Hierro, Vitamina C, Vitamina D).
- Se mantiene la estructura visual y lógica del modal original, añadiendo la sección de micronutrientes como un paso intermedio antes de la selección de porciones.
- Los valores ingresados se almacenan en variables globales para su uso en la pantalla de detalles del alimento.

Estos cambios solo pueden visualizarse correctamente ejecutando la demo con Puppeteer, ya que permiten modificar el JS en tiempo real y mostrar el flujo completo de la funcionalidad implementada.

---

## Tiempo dedicado y dificultades técnicas

Esta tarea requirió una dedicación intensiva de entre 6 y 8 horas diarias durante los 3 días de la prueba (de lunes a jueves). El proceso incluyó varios intentos y abordajes técnicos para lograr modificar el modal dinámico de creación de alimentos, enfrentando los siguientes desafíos:

- **Acceso al modal dinámico:** El modal depende de respuestas del backend para crearse y renderizarse correctamente. Inicialmente se intentó copiar todos los archivos del portal usando las DevTools, pero muchos elementos se cargaban de forma incompleta por su naturaleza dinámica.
- **Simulación de backend:** Se intentó crear un backend falso usando Python, la librería `mock` y ayuda de IA, generando endpoints y respuestas simuladas para las rutas clave. Sin embargo, la complejidad y extensión de la aplicación, junto con la interconexión de sus módulos, hacían que cualquier error rompiera la página o generara fallos, por lo que se descartó esta opción.
- **Recreación manual del modal:** Se intentó recrear el modal desde cero en un archivo aparte, pero la cantidad de estilos, animaciones y funciones interdependientes hacían inviable esta solución en el tiempo disponible.
- **Análisis profundo del código:** Se dedicó un día completo a leer y entender la cascada de funciones clave, logrando identificar y modificar el flujo necesario en el JS. Sin embargo, no se podía comprobar visualmente el resultado porque el modal es un popup dinámico que depende del backend.
- **Sustitución directa del JS:** Se intentó reemplazar el archivo modificado usando las DevTools, pero las validaciones y la seguridad del sitio impedían que la página funcionara correctamente.
- **Solución final con Puppeteer:** Finalmente, se concluyó que la única forma de visualizar los cambios era tener acceso a las respuestas originales del backend y utilizar el JS modificado. Tras investigar, se encontró la solución con Puppeteer, que permitió interceptar y modificar el JS en tiempo real, mostrando el flujo completo y los cambios realizados.

Este proceso refleja el nivel de análisis, resiliencia y capacidad técnica aplicado para cumplir con los objetivos de la prueba, documentando cada intento y decisión en este README.

---







