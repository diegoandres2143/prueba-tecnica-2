let finalmente = {
    fechaInicio: "6 de Octubre",
    fechaActual: "20 de Diciembre"
}

function pruebaTecnicaTrainkees (finalmente) {
    const requisitos= `
    1. Modificar el flujo de crear alimento para crear un nuevo paso después del primero 
    (primera modal) donde se rellenen una serie de campos que llamaremos Micronutrientes: 
    Hierro, Vitamina C y Vitamina D. Para esto, mantener la misma estructura y estilo que se 
    usa actualmente en el código.  
    
    2. Adapta la pantalla de detalles de un alimento para mostrar estos datos nuevos
    `
}


// var elemento = document.getElementById('texto-caja');
// elemento.innerText = 'Es un honor';

// $(document).ready(function() {
//     $('#texto-caja').text("Poco a poco");
// });


//Funciones implicadas:

/*
1. pintadoParcialAlimentos (Línea ~2991)
Propósito: Pinta en la tabla los alimentos a mostrar, de a pocos (paginado/carga incremental).
Flujo: Calcula cuántos alimentos cargar, llama a pintarAlimentosDeAPocos, y gestiona el scroll para cargar 
más si es necesario.
*/

var alimentosPorCarga = 10
var stopCargaAlimentos = false
function pintadoParcialAlimentos(listaAlimentosMostrar, pantalla) {
    var alimentosCargados = 0
    var alimentosACargar = alimentosPorCarga
    stopCargaAlimentos = false
    if (alimentosACargar >= listaAlimentosMostrar.length) {
        alimentosACargar = listaAlimentosMostrar.length
        stopCargaAlimentos = true
    }

    pintarAlimentosDeAPocos(listaAlimentosMostrar, alimentosCargados, alimentosACargar, pantalla)
    if ((mobileNav() || isTouchDevice()) && !stopCargaAlimentos) {
        alimentosCargados = alimentosCargados + alimentosPorCarga
        alimentosACargar = alimentosACargar + alimentosPorCarga
        pintarAlimentosDeAPocos(listaAlimentosMostrar, alimentosCargados, alimentosACargar, pantalla)
    }

    if ($('#crearEditarRecetaBuscarIngredientes').is(':visible')) {
        $('#crearEditarRecetaBuscarIngredientes .zonaContenidoScrolleable').off('scroll');
        $('#crearEditarRecetaBuscarIngredientes .zonaContenidoScrolleable').on('scroll', function () {
            cargarMasAlimentosAlScrollear(listaAlimentosMostrar, stopCargaAlimentos, pantalla)
        });
    }
    else if ($('#alimentos').is(':visible')) {
        $('#interiorZonaPrincipal').off('scroll');
        $('#interiorZonaPrincipal').on('scroll', function () {
            cargarMasAlimentosAlScrollear(listaAlimentosMostrar, stopCargaAlimentos, pantalla)
        });
    }
}

/*
2. pintarAlimentosDeAPocos (Línea ~3020)
Propósito: Genera el HTML de los alimentos a mostrar y lo inserta en la tabla.
Flujo: Recorre el array de alimentos a pintar, genera el HTML y lo añade al DOM. Llama a accionesAlimentosEnAlimentos 
y accionesBuscarIngredientesReceta para asociar eventos.
*/

function pintarAlimentosDeAPocos(listaAlimentosMostrar, alimentosCargados, alimentosACargar, pantalla) {
    pantalla.find('.zonaCargandoEjercicios').hide()
    var listaAlimentosAPintar = ''
    for (var i = alimentosCargados; i < alimentosACargar; i++) {
        listaAlimentosAPintar += listaAlimentosMostrar[i]
    }
    pantalla.find('.cuerpoTabla').append(listaAlimentosAPintar)
    accionesAlimentosEnAlimentos()
    accionesBuscarIngredientesReceta()
}


/*
3. accionesAlimentosEnAlimentos (Línea ~3052)
Propósito: Asocia los eventos de click para crear, seleccionar y mostrar opciones de alimentos.
Flujo:
El botón .crearAlimento llama a lanzarModalCrearEditarAlimento con false (nuevo alimento).
El click en una fila de alimento muestra detalles.
El click en .botonOpciones muestra opciones adicionales.
*/

function accionesAlimentosEnAlimentos() {
    $('#alimentos .botonrojo.crearAlimento').off('click')
    $('#alimentos .botonrojo.crearAlimento').on('click', function () {
        resetearDatosModalAlimento()
        lanzarModalCrearEditarAlimento(false)
    });
    $('#alimentos .filaAlimento').off('click')
    $('#alimentos .filaAlimento').on('click', function () {
        if (clickEnFilaAlimento == false) {
            posScrollAlimento = $('#interiorZonaPrincipal').scrollTop()

            $('#interiorZonaPrincipal').removeClass('conPadding')
            let idAlimento = $(this).attr('idalimento')
            cargarYMostrarDetallesAlimento(idAlimento)
        }
        clickEnFilaAlimento = false;
    });
    $('#alimentos .botonOpciones').off('click')
    $('#alimentos .botonOpciones').on('click', function () {
        clickEnFilaAlimento = true;
        let idAlimento = $(this).closest('.filaAlimento').attr('idalimento')
        let textoAlimentoEnRecetas = getTextoAlimentoEnRecetas(idAlimento)
        if ($(this).hasClass('eliminar')) {
            var fila = $(this).closest('.filaAlimento')
            let datosConfirm = {
                titulo: '¡Atención!',
                texto: '¿Seguro que quieres eliminar este alimento? ' + textoAlimentoEnRecetas,
                botonPrimario: {
                    texto: 'SÍ, ELIMINAR',
                    accion: function () {
                        eliminarAlimento(fila)
                    }
                },
                botonSecundario: {
                    texto: 'CANCELAR'
                }
            }
            generarConfirm(datosConfirm)
        }
        else if ($(this).hasClass('editar')) {
            let idAlimento = $(this).closest('.filaAlimento').attr('idalimento')
            let datosAlimento = recuperarDatosAlimento(idAlimento)
            resetearDatosModalAlimento()
            prepararDatosModalAlimento(datosAlimento)
            lanzarModalCrearEditarAlimento(datosAlimento)
        }
    });
}

/*
4. lanzarModalCrearEditarAlimento (Línea ~3322)
Propósito: Muestra el modal para crear o editar un alimento.
Flujo:
Prepara el modal con título, pasos, botones y contenido.
El botón "SIGUIENTE" valida el nombre, tipo y unidad, y si todo está correcto, llama a lanzarModalPorcionesAlimento.
El contenido del modal se genera con recuperarConfigurarAlimentoHtml.
Llama a accionesConfigurarAlimento para asociar eventos a los campos del modal.
*/

var idAlimentoEditando = ''
var nombreAlimento = ''
var unidadAlimento = ''
var valoresAlimento = {}
var tipoAlimento = []
var alergenosAlimento = []
function lanzarModalCrearEditarAlimento(datosAlimento) {
    let botonAtras = $('#vistaDietaDentro').is(':visible') ? function () {
        lanzarModalCrearRecetaOAlimento()
        $('#crearEditarAlimentoConfigurar').remove()
    }
        : null
    let tituloModal = datosAlimento === false ? 'NUEVO ALIMENTO' : 'EDITAR ALIMENTO'
    let datosPopUp = {
        id: 'crearEditarAlimentoConfigurar',
        clases: ['estandar', 'configurar', 'nuevo'],
        cabecera: {
            clase: 'cabeceraSinSubtitulo',
            icono: svg('alimento'),
            titulo: tituloModal
        },
        pasosPopUp: {
            pasoActual: 1,
            pasosTotales: 3
        },
        botonCerrar: {
            opcionesCerrar: datosConfirmCerrarModalRutina,
        },
        botonAtras: botonAtras,
        botonSiguiente: {
            texto: 'SIGUIENTE',
            accion: function () {
                if (nombreAlimento != '') {
                    if (tipoAlimento.length == 0) {
                        tipoAlimento = [{ id: 23 }]
                    }
                    if (unidadAlimento == '') {
                        unidadAlimento = 'gramos'
                    }
                    lanzarModalPorcionesAlimento(datosAlimento)
                    comprobarSiFaltaUnValorNutricional()
                    $('#crearEditarAlimentoConfigurar').remove()
                }
                else {
                    $('#crearEditarAlimentoConfigurar input[name="nombre"]').focus()
                    $('#crearEditarAlimentoConfigurar .boton.siguiente').removeClass('desactivado')
                }
            }
        },
        contenido: {
            contenidoScrolleable: recuperarConfigurarAlimentoHtml(datosAlimento)
        }
    }
    generarPopUp(datosPopUp)
    accionesConfigurarAlimento()
}

/*
5. recuperarConfigurarAlimentoHtml (Línea ~3367)
Propósito: Genera el HTML del formulario de configuración del alimento (nombre, valores nutricionales, tipo, alérgenos).
Flujo: Usa variables globales y helpers para armar el formulario.
*/

function recuperarConfigurarAlimentoHtml(datosAlimento) {
    let configAlimentoHtml = ''

    let valoresNutri = getValoresNutri()
    let referenciaValoresNutri = unidadAlimento == 'ml' ? 'ml' : 'g'
    let listadoTiposAlimento = getTiposAlimento()
    let listadoAlergenosAlimento = getAlergenosAlimento()

    configAlimentoHtml = '\
                <p class="pregunta">Nombre del alimento</p>\
                <input type="text" placeholder="Ej.: Pavo en lonchas" maxlength="40" name="nombre" autocomplete="off" value="'+ nombreAlimento + '">\
                <p class="pregunta valores">Valores nutricionales por cada </p>\
                <div class="referenciaValores" unidad="'+ referenciaValoresNutri + '">100' + referenciaValoresNutri + '</div>\
                '+ svg('editar', 'iconoCambiarReferencia') + '\
                <div class="zonaValoresNutri">\
                    '+ valoresNutri + '\
                </div>\
                <p class="pregunta">Tipo</p>\
                <div class="fila filaEscogerTipo filaRespuesta soloUno">\
                    '+ listadoTiposAlimento + '\
                </div>\
                <p class="pregunta">Alérgenos</p>\
                <div class="fila filaEscogerAlergeno filaRespuesta">\
                    '+ listadoAlergenosAlimento + '\
                </div>'

    return configAlimentoHtml
}

/*
6. accionesConfigurarAlimento (Línea ~3454)
Propósito: Asocia eventos a los campos del modal de configuración.
Flujo:
Clicks para marcar tipo/alérgeno.
Inputs para el nombre y valores nutricionales.
Cambio de referencia (g/ml).
Validaciones y actualización de variables globales.
*/

function accionesConfigurarAlimento() {
    $('#crearEditarAlimentoConfigurar .posibleMarcar').off('click')
    $('#crearEditarAlimentoConfigurar .posibleMarcar').on('click', function () {
        if ($(this).hasClass('marcado')) {
            if ($(this).closest('.filaRespuesta').hasClass('soloUno')) {
                $(this).closest('.filaRespuesta').find('.marcado').removeClass('marcado')
            }
            $(this).removeClass('marcado')
        }
        else {
            if ($(this).closest('.filaRespuesta').hasClass('soloUno')) {
                $(this).closest('.filaRespuesta').find('.marcado').removeClass('marcado')
            }
            $(this).addClass('marcado')
        }
        if ($(this).parent().hasClass('filaEscogerTipo') && ($(this).attr('id') == 15 || $(this).attr('id') == 16) && (unidadAlimento == 'gramos' || unidadAlimento == '')) {
            $('#crearEditarAlimentoConfigurar .referenciaValores').html('100mL')
            $('#crearEditarAlimentoConfigurar .referenciaValores').attr('unidad', 'ml')
            unidadAlimento = 'ml'
        }
        guardarDatosConfigAlimento()
    })
    $('#crearEditarAlimentoConfigurar input[name="nombre"]').off('keyup input paste')
    $('#crearEditarAlimentoConfigurar input[name="nombre"]').on('keyup input paste', function () {
        nombreAlimento = $(this).val()
    })
    $('#crearEditarAlimentoConfigurar .iconoCambiarReferencia').off('click')
    $('#crearEditarAlimentoConfigurar .iconoCambiarReferencia').on('click', function () {
        let referenciaActual = $(this).prev().attr('unidad')
        if (referenciaActual == 'g') {
            $('#crearEditarAlimentoConfigurar .referenciaValores').html('100mL')
            $('#crearEditarAlimentoConfigurar .referenciaValores').attr('unidad', 'ml')
            unidadAlimento = 'ml'
        }
        else {
            $('#crearEditarAlimentoConfigurar .referenciaValores').html('100g')
            $('#crearEditarAlimentoConfigurar .referenciaValores').attr('unidad', 'g')
            unidadAlimento = 'gramos'
        }
    })
    $('#crearEditarAlimentoConfigurar .zonaValor input').off('keyup paste')
    $('#crearEditarAlimentoConfigurar .zonaValor input').on('keyup paste', function () {
        let campo = $(this).attr('campo')
        let valor = $(this).val()
        let nuevoValor = $(this).val().length > 0 ? comprobarSoloNumerosYComa(valor) : null

        $(this).val(nuevoValor)
        nuevoValor = nuevoValor ? nuevoValor.replace(',', '.') : null
        valoresAlimento[campo] = nuevoValor ? Math.round(parseFloat(nuevoValor) * 100) / 100 : null
    })
    $('#crearEditarAlimentoConfigurar .zonaValor input').off('blur')
    $('#crearEditarAlimentoConfigurar .zonaValor input').on('blur', function () {
        $('#crearEditarAlimentoConfigurar .zonaAvisoKcal').remove()
        let camposValores = $('#crearEditarAlimentoConfigurar .zonaValor input')
        let algunoVacio = false
        for (let i = 0; i < camposValores.length; i++) {
            if (camposValores.eq(i).val().length == 0) {
                algunoVacio = true
            }
        }
        if (!algunoVacio) {
            comprobarSiKcalCuadran()
        }
    })
}

/*
7. lanzarModalPorcionesAlimento (Línea ~3608)
Propósito: Muestra el modal para definir las porciones del alimento.
Flujo: Permite agregar, editar y eliminar porciones antes de guardar el alimento.
*/

var porcionesAlimento = []
    function lanzarModalPorcionesAlimento(datosAlimento) {
        let datosPopUp = {
            id: 'crearEditarAlimentoPorciones', 
            clases: ['estandar', 'porciones', 'nuevo'],
            cabecera: {
                clase: 'cabeceraSinSubtitulo',
                icono: svg('porcion'),
                titulo: 'PORCIONES'
            },
            pasosPopUp: {
                pasoActual: 2,
                pasosTotales: 3
            },
            botonCerrar: {
                opcionesCerrar: datosConfirmCerrarModalRutina, 
            },
            botonAtras: function () {
                    lanzarModalCrearEditarAlimento(datosAlimento)
                    $('#crearEditarAlimentoPorciones').remove()
                },
            botonSiguiente: {
                texto: 'SIGUIENTE',
                accion: function () {
                    lanzarModalImagenAlimento(datosAlimento)
                    $('#crearEditarAlimentoPorciones').remove()
                }
            },
            contenido: {      
                contenidoScrolleable: recuperarPorcionesAlimentoHtml(datosAlimento) 
            }            
        }
        generarPopUp(datosPopUp)
        accionesPorcionesAlimento()
    }


/*
8. enviarDatosAlimento (Línea ~3941)
Propósito: Envía los datos del nuevo alimento al backend mediante AJAX.
Flujo: Recoge los datos de las variables globales y realiza la petición para guardar el alimento.
*/

// Funciones generadorPopUp:

function generarPopUp(datosPopUp) {
    let popUpHtml = ''
    let idPopUp = datosPopUp.id ? datosPopUp.id : 'popUp' + ($('#zonaPopUps > *').length + 1)
    let clasesPopUp = getClasesPopUp(datosPopUp)
    let cerrarPopUpHtml = getCerrarPopUp(datosPopUp)
    let cabeceraHtml = getCabecera(datosPopUp)
    let clasesCabecera = getClasesCabecera(datosPopUp)
    let atrasHtml = getAtras(datosPopUp)
    let contenidoHtml = getContenido(datosPopUp)
    let pasosPopUpHtml = getBarraPasosPopUp(datosPopUp)
    let botonSiguienteHtml = getBotonSiguiente(datosPopUp)

    popUpHtml += '<div id="' + idPopUp + '" class="popUp ' + clasesPopUp + clasesCabecera + '">\
                    <div class="fondo"></div>\
                    <div class="tarjeta">\
                        '+ cerrarPopUpHtml + '\
                        '+ cabeceraHtml + '\
                        <div class="contenidoPopUp">\
                            '+ atrasHtml + '\
                            '+ contenidoHtml + '\
                        </div>\
                        '+ pasosPopUpHtml + '\
                        '+ botonSiguienteHtml + '\
                    </div>\
                </div>'

    $('#zonaPopUps').append(popUpHtml)
    $('#' + idPopUp).show()

    // Paramos cualquier video que se estuviera reproduciendo
    $('video').trigger('pause');

    // ACCIONES DEL POPUP
    mostrarCuadroInfo()
    accionesCerrar(datosPopUp)
    accionesAtras(datosPopUp)
    accionesSiguiente(datosPopUp)
    accionesSeleccion(datosPopUp)
}

// Dudas para consultarle a Álvaro:
/*
1. Dónde se guardan las variables del atributo svg('camara') en la función constructora 
de la modal de alimentos, dado que esa debe ser un svg asociado a una variable. 
Sin embargo, como no lo encuentro, lo que haré será asignarle el .svg directamente, dado que
como dice la documentación de generarPopUp, en esta sección:


(contenido: {      
    seleccion: {   
        textoExplicacion: 'Texto explicativo de la seleccion',
        opciones: [
            {
                accion: 'Entrenamiento',
                icono: '<svg></svg>',
                titulo: 'Opcion 1',
                texto: 'Texto info 1',            
                tipo: 'proximamente'
            }
)

Icono, siempre nos va a pedir el .svg completo entre comillas simples. 
*/

// Desarrollo, requisito 1:

// 1. Modificar la función de lanzarModalCrearEditarAlimento:

function lanzarModalCrearEditarAlimento(datosAlimento) {
    let botonAtras = $('#vistaDietaDentro').is(':visible') ? function () {
        lanzarModalCrearRecetaOAlimento()
        $('#crearEditarAlimentoConfigurar').remove()
    }
        : null
    let tituloModal = datosAlimento === false ? 'NUEVO ALIMENTO' : 'EDITAR ALIMENTO'
    let datosPopUp = {
        id: 'crearEditarAlimentoConfigurar',
        clases: ['estandar', 'configurar', 'nuevo'],
        cabecera: {
            clase: 'cabeceraSinSubtitulo',
            icono: svg('alimento'),
            titulo: tituloModal
        },
        pasosPopUp: {
            pasoActual: 1,
            pasosTotales: 4
        },
        botonCerrar: {
            opcionesCerrar: datosConfirmCerrarModalRutina,
        },
        botonAtras: botonAtras,
        botonSiguiente: {
            texto: 'SIGUIENTE',
            accion: function () {
                if (nombreAlimento != '') {
                    if (tipoAlimento.length == 0) {
                        tipoAlimento = [{ id: 23 }]
                    }
                    if (unidadAlimento == '') {
                        unidadAlimento = 'gramos'
                    }
                    lanzarModalMicronutrientesAlimento(datosAlimento)
                    comprobarSiFaltaUnValorNutricional()
                    $('#crearEditarAlimentoConfigurar').remove()
                }
                else {
                    $('#crearEditarAlimentoConfigurar input[name="nombre"]').focus()
                    $('#crearEditarAlimentoConfigurar .boton.siguiente').removeClass('desactivado')
                }
            }
        },
        contenido: {
            contenidoScrolleable: recuperarConfigurarAlimentoHtml(datosAlimento)
        }
    }
    generarPopUp(datosPopUp)
    accionesConfigurarAlimento()
}

// 2. Modificar la función de lanzarPorcionesAlimento:

var porcionesAlimento = []
    function lanzarModalPorcionesAlimento(datosAlimento) {
        let datosPopUp = {
            id: 'crearEditarAlimentoPorciones', 
            clases: ['estandar', 'porciones', 'nuevo'],
            cabecera: {
                clase: 'cabeceraSinSubtitulo',
                icono: svg('porcion'),
                titulo: 'PORCIONES'
            },
            pasosPopUp: {
                pasoActual: 2,
                pasosTotales: 3
            },
            botonCerrar: {
                opcionesCerrar: datosConfirmCerrarModalRutina, 
            },
            botonAtras: function () {
                    lanzarModalCrearEditarAlimento(datosAlimento)
                    $('#crearEditarAlimentoPorciones').remove()
                },
            botonSiguiente: {
                texto: 'SIGUIENTE',
                accion: function () {
                    lanzarModalImagenAlimento(datosAlimento)
                    $('#crearEditarAlimentoPorciones').remove()
                }
            },
            contenido: {      
                contenidoScrolleable: recuperarPorcionesAlimentoHtml(datosAlimento) 
            }            
        }
        generarPopUp(datosPopUp)
        accionesPorcionesAlimento()
    }

    function recuperarPorcionesAlimentoHtml(datosAlimento)  {
        let unidad = unidadAlimento == 'ml' ? 'ml' : 'g'
        let listadoPorciones = getListadoPorcionesAlimento(datosAlimento)

        return '<div class="zonaPorciones">\
                    <div class="cabeceraPorciones">\
                        <div class="colPorcion">Porción</div>\
                        <div class="colEquivalencia">Equivalencia ('+unidad+')</div>\
                    </div>\
                    <div class="listadoPorciones">\
                        '+listadoPorciones+'\
                    </div>\
                    <div class="addEquivalencia">+ Añadir porción</div>\
                    <div class="zonaTextoExplicativo">\
                        <div class="textoExplicativo">Añadir porciones que normalmente uses te hará aún mas fácil crear recetas y dietas. Ej.: 1 loncha equivale a 10g de pavo</div>\
                    </div>\
                </div>'
    }

    function getListadoPorcionesAlimento() {
        let unidad = unidadAlimento == 'ml' ? 'Mililitros' : 'Gramos'
        let listadoTodasPorciones = getListadoTodasPorciones()

        let listadoPorcionesHtml = ''
        for (let i = 0; i < porcionesAlimento.length; i++) {
            let porcion = porcionesAlimento[i]
            listadoPorcionesHtml += '<div class="filaPorcion" idporcion="'+porcion.idPorcion+'" porcion="'+porcion.porcion+'">\
                                        <div class="campoPorcion colPorcion filtros" nombre="Selecciona una porción">\
                                            <div class="nombreFiltro seleccionado">'+traducirIdPorcionAlimento(porcion.idPorcion)+'</div>\
                                            <div class="lineaSeparadora"></div>\
                                            '+svg('flechaNueva','flechaPlegar')+'\
                                            <div class="listaPorciones">\
                                                <div class="contenedorFilasPorciones">\
                                                    '+listadoTodasPorciones+'\
                                                </div>\
                                            </div>\
                                        </div>\
                                        <div class="campoEquivalencia colEquivalencia">\
                                            <input type="text" campo="equivalencia" placeholder="'+unidad+'" value="'+porcion.porcion+'" maxlength="6">\
                                        </div>\
                                        <div class="eliminarPorcion">'+svg('papelera')+'</div>\
                                    </div>'
        }

        if (porcionesAlimento.length == 0) {
            listadoPorcionesHtml += getFilaPorcionVacia()
        }

        return listadoPorcionesHtml
    }

    function getListadoTodasPorciones() {
        let listadoPorciones = ''
        for (let i = 2; i < GLOBAL.porcionesAlimentos.length; i++) {
             listadoPorciones += '<div class="fila" idporcion="'+GLOBAL.porcionesAlimentos[i].id+'">'+GLOBAL.porcionesAlimentos[i].nombre+'</div>'
        }
        return listadoPorciones
    }



    lanzarModalMicronutrientesAlimento

// Desarrollo, requisito 2:
Falta añadir el flujo de funciones implicadas
