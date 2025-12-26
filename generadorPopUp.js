/*

1. CONFIGURACION DE PARAMETROS PARA EL POPUP

let datosPopUp = {
id: 'modalPrueba', 
clases: [
    'clase1',
    'clase2'
],
cabecera: {
    clase: 'cabeceraCliente', // Las opciones por ahora son: cabeceraCliente, cabeceraEjercicio, cabeceraReceta, cabeceraSinSubtitulo
    imagen: 'https://traineeks.blob.core.windows.net/imagenes/imagenEntrenador/16e_a5b8e257f5833d8df87660270b173f56010947f1-reducida.jpg',   // No se puede poner imagen E icono
    icono: '<svg></svg>',
    titulo: 'TÍTULO MODAL',   
    subtitulo: {
        icono: '<svg></svg>',
        numEstados: 2,
        textoSubtitulo: 'Subtitulo',
        textoAux: 'fecha',
        mensaje: 'Titulonegrita<br><span>fecha</span>',  // Preparado para que el span sea en gris y fino, y el resto negro y negrita
        elementoHtml: '<div></div>'     // Preparado para poner lo que queramos
    },   
    pasos: {
        pasoActivo: 2,
        iconosPasos: [
            '<svg></svg>',
            '<svg></svg>',
            '<svg></svg>'
        ]
    }  
},
pasosPopUp: {   // En caso de que queramos que aparezca la barra abajo indicando por donde está en el flujo
    pasoActual: 3,
    pasosTotales: 5
},
botonAtras: function() {},
botonCerrar: {   
    botonInfo: {
        titulo: 'Titulo info',
        texto: 'Texto info'
    },
    opcionesCerrar: {
        accion: function() {},
        modalConfirm: {
            titulo: 'Titulo confirm',
            texto: 'Texto confirm',
            botonPrimario: {
                texto: 'SÍ, SEGURO',
                accion: function() {}
            },
            botonSecundario: {
                texto: 'NO, CANCELAR',
                accion: function() {}
            }        
        }
    }   
}, 
botonSiguiente: {
    texto: 'CONTINUE',
    desactivado: true,
    accion: function () {},
    textoAlertDesactivado: 'adharh'    // Saca un alert en caso de pulsar en el boton desactivado
},
contenido: {      
    seleccion: {   
        textoExplicacion: 'Texto explicativo de la seleccion',
        opciones: [
            {
                accion: 'Entrenamiento',
                icono: '<svg></svg>',
                titulo: 'Opcion 1',
                texto: 'Texto info 1',            
                tipo: 'proximamente'
            },
            {
                accion: 'Nutricion',
                icono: '<svg></svg>',
                titulo: 'Opcion 2',
                texto: 'Texto info 2',            
                tipo: 'bloqueado',            
                accionInfoBloqueo: function() {}            
            },
            {
                accion: 'Nutricion',
                icono: '<svg></svg>',
                titulo: 'Opcion 3',
                texto: 't vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum delenit',            
            }
        ]
    },     
    contenidoScrolleable: '<div class="zonaPreguntas"></div>',     
    contenidoCentrado: '<div></div>',  
    confirmacion: {
        icono: '<svg class="checkmark" class="claseSVG" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><circle class="checkmark__circle" cx="26" cy="26" r="25" fill="none"/><path class="checkmark__check" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/></svg>',
        titulo: 'Confirmacion',
        texto: '¡Se confirma tu acción!',                 
    },    
    conImagenGrande: {
        imagen: 'https://traineeks.blob.core.windows.net/imagenes/portadaEntrenador/33e_b3521184c3815a2f6ebd9178cfaaf980318bfa99.jpg',
        titulo: 'Titulo con imagen grande',
        texto: 'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat',              
    }   
}
}

2. LLAMADAS A LAS FUNCIONES

cargandoPopUp(textoCargando, tipoCabecera, ajaxCallEnCurso, sinCerrar)
setTimeout(function() {
    $('#cargandoPopUp').remove()
    generarPopUp(datosPopUp)
}, 3000)

*/


// GENERAMOS EL POPUP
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

// FUNCIONES PARA OBTENER LOS ELEMENTOS DEL POPUP
function getClasesPopUp(datosPopUp) {
    let listadoClases = ''
    if (datosPopUp.clases && datosPopUp.clases.length > 0) {
        for (let i = 0; i < datosPopUp.clases.length; i++) {
            if (i != 0) {
                listadoClases += ' '
            }
            listadoClases += datosPopUp.clases[i]
        }
    }
    return listadoClases
}

function getCerrarPopUp(datosPopUp) {
    let htmlCerrar = ''
    if (datosPopUp.botonCerrar) {
        let botonInfo = ''
        let claseConInfo = ''
        if (datosPopUp.botonCerrar.botonInfo) {
            claseConInfo = ' conInfo'
            botonInfo = '<div class="circuloInfo">\
                            <svg class="iconoInfo" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\
                                viewBox="0 0 100 100" style="enable-background:new 0 0 100 100;" xml:space="preserve">\
                                <g>\
                                    <g>\
                                        <path d="M62.162,0c6.696,0,10.043,4.567,10.043,9.789c0,6.522-5.814,12.555-13.391,12.555\
                                            c-6.344,0-10.045-3.752-9.869-9.947C48.945,7.176,53.35,0,62.162,0z M41.543,100c-5.287,0-9.164-3.262-5.463-17.615l6.07-25.457\
                                            c1.057-4.077,1.23-5.707,0-5.707c-1.588,0-8.451,2.816-12.51,5.59L27,52.406C39.863,41.48,54.662,35.072,61.004,35.072\
                                            c5.285,0,6.168,6.361,3.525,16.148L57.58,77.98c-1.234,4.729-0.703,6.359,0.527,6.359c1.586,0,6.787-1.963,11.896-6.041L73,82.377\
                                            C60.488,95.1,46.83,100,41.543,100z"/>\
                                    </g>\
                                </g>\
                            </svg>\
                            <div class="bloqueCuadroInfo">\
                                <div class="tituloCuadroInfo">'+ datosPopUp.botonCerrar.botonInfo.titulo + '</div>\
                                <div class="textoCuadroInfo">'+ datosPopUp.botonCerrar.botonInfo.texto + '</div>\
                            </div>\
                        </div>'
        }
        htmlCerrar += '<div class="fondoCerrar' + claseConInfo + '">\
                       <svg class="cerrarPopUp" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\
                                viewBox="0 0 47.971 47.971" style="enable-background:new 0 0 47.971 47.971;" xml:space="preserve">\
                            <g>\
                                <path d="M28.228,23.986L47.092,5.122c1.172-1.171,1.172-3.071,0-4.242c-1.172-1.172-3.07-1.172-4.242,0L23.986,19.744L5.121,0.88\
                                    c-1.172-1.172-3.07-1.172-4.242,0c-1.172,1.171-1.172,3.071,0,4.242l18.865,18.864L0.879,42.85c-1.172,1.171-1.172,3.071,0,4.242\
                                    C1.465,47.677,2.233,47.97,3,47.97s1.535-0.293,2.121-0.879l18.865-18.864L42.85,47.091c0.586,0.586,1.354,0.879,2.121,0.879\
                                    s1.535-0.293,2.121-0.879c1.172-1.171,1.172-3.071,0-4.242L28.228,23.986z"/>\
                            </g>\
                        </svg>\
                       '+ botonInfo + '\
                    </div>'
    }
    return htmlCerrar
}


function mostrarCuadroInfo() {
    let mostrando = false
    $('.popUp .circuloInfo').off('mouseover');
    $('.popUp .circuloInfo').on('mouseover', function () {
        if (!mostrando) {
            $(this).find('.bloqueCuadroInfo').fadeIn(200)
            mostrando = true
            setTimeout(function () {
                mostrando = false
            }, 200)
        }
    });
    $('.popUp .circuloInfo').off('mouseleave');
    $('.popUp .circuloInfo').on('mouseleave', function () {
        $(this).find('.bloqueCuadroInfo').fadeOut(100)
    });
}

function getCabecera(datosPopUp) {
    let cabeceraHtml = ''
    if (datosPopUp.cabecera) {
        let imagenCabeceraHtml = datosPopUp.cabecera.imagen && datosPopUp.cabecera.clase != 'cabeceraSinSubtitulo' ? '<div class="imagenCabecera" style="background-image: url(' + datosPopUp.cabecera.imagen + ')"></div>' : ''
        let iconoCabeceraHtml = datosPopUp.cabecera.icono && datosPopUp.cabecera.clase == 'cabeceraSinSubtitulo' ? '<div class="iconoCabecera">' + datosPopUp.cabecera.icono + '</div>' : ''
        let tituloCabeceraHtml = datosPopUp.cabecera.titulo ? '<div class="tituloCabecera">' + datosPopUp.cabecera.titulo + '</div>' : ''
        let subtituloCabeceraHtml = datosPopUp.cabecera.subtitulo ? getSubtituloCabecera(datosPopUp.cabecera.subtitulo) : ''
        let pasosCabeceraHtml = datosPopUp.cabecera.pasos ? getPasosCabeceraHtml(datosPopUp.cabecera.pasos) : ''

        cabeceraHtml = '<div class="cabeceraPopUp">\
                            '+ imagenCabeceraHtml + '\
                            '+ iconoCabeceraHtml + '\
                            '+ tituloCabeceraHtml + '\
                            '+ subtituloCabeceraHtml + '\
                            '+ pasosCabeceraHtml + '\
                        </div>'
    }
    return cabeceraHtml
}

function getSubtituloCabecera(datosSubtitulo) {
    if (datosSubtitulo.elementoHtml) {
        return '<div class="subtituloCabeceraPopUp">\
                    <div class="elementoCabecera">'+ datosSubtitulo.elementoHtml + '</div>\
                </div>'
    }
    else {
        let iconoSubtituloHtml = datosSubtitulo.icono ? '<div class="iconoSubtituloCabeceraPopUp">\
                                                            '+ datosSubtitulo.icono + '\
                                                        </div>' : ''
        let numEstadosHtml = datosSubtitulo.numEstados ? '<div class="numEstadosSubtituloCabeceraPopUp">' + datosSubtitulo.numEstados + '</div>' : ''
        let textoSubtituloHtml = datosSubtitulo.textoSubtitulo ? '<div class="textoSubtituloCabecera">' + datosSubtitulo.textoSubtitulo + '</div>' : ''
        let textoAuxHtml = datosSubtitulo.textoAux ? '<div class="textoAuxCabecera">' + datosSubtitulo.textoAux + '</div>' : ''
        let claseCabeceraConAux = datosSubtitulo.textoAux ? ' subtituloConAux' : ''
        let textoMensajeHtml = datosSubtitulo.mensaje ? '<div class="mensajeCabecera">' + datosSubtitulo.mensaje + '</div>' : ''

        return '<div class="subtituloCabeceraPopUp' + claseCabeceraConAux + '">\
                    '+ iconoSubtituloHtml + '\
                    '+ numEstadosHtml + '\
                    '+ textoSubtituloHtml + '\
                    '+ textoAuxHtml + '\
                    '+ textoMensajeHtml + '\
                </div>'
    }
}

function getPasosCabeceraHtml(datosPasos) {
    let pasosCabeceraHtml = '<div class="pasosCabecera">'
    for (let i = 0; i < datosPasos.iconosPasos.length; i++) {
        let clasePasoActivo = ''
        if (i > 0) {
            pasosCabeceraHtml += '<p class="union">....</p>'
        }
        if (datosPasos.pasoActivo == (i + 1)) {
            clasePasoActivo = ' seleccionado'
        }
        pasosCabeceraHtml += '<div class="paso' + clasePasoActivo + '">\
                                '+ datosPasos.iconosPasos[i] + '\
                            </div>'
    }
    pasosCabeceraHtml += '</div>'

    return pasosCabeceraHtml
}

function getClasesCabecera(datosPopUp) {
    let clasesCabecera = ''
    if (datosPopUp.cabecera) {
        clasesCabecera = ' conCabecera'
    }
    if (datosPopUp.cabecera && datosPopUp.cabecera.clase) {
        clasesCabecera += ' ' + datosPopUp.cabecera.clase
    }
    return clasesCabecera
}

function getAtras(datosPopUp) {
    let claseConImagenGrande = (datosPopUp.contenido && datosPopUp.contenido.conImagenGrande) ? ' conImagenGrande' : ''
    let botonAtrasHtml = ''
    if (datosPopUp.botonAtras) {
        botonAtrasHtml = '<div class="zonaBotonAtras' + claseConImagenGrande + '">\
                            <svg class="atras" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 512 512" style="enable-background:new 0 0 512 512;" xml:space="preserve">\
                                        <path d="M491.318,235.318H20.682C9.26,235.318,0,244.578,0,256c0,11.423,9.26,20.682,20.682,20.682h470.636\
                                            c11.423,0,20.682-9.259,20.682-20.682C512,244.578,502.741,235.318,491.318,235.318z"></path>\
                                        <path d="M49.932,256L211.795,94.136c8.077-8.077,8.077-21.172,0-29.249c-8.077-8.076-21.172-8.076-29.249,0L6.058,241.375\
                                            c-8.077,8.077-8.077,21.172,0,29.249l176.488,176.488c4.038,4.039,9.332,6.058,14.625,6.058c5.293,0,10.587-2.019,14.625-6.058\
                                            c8.077-8.077,8.077-21.172,0-29.249L49.932,256z"></path>\
                            </svg>\
                        </div>'
    }
    return botonAtrasHtml
}

function getContenido(datosPopUp) {
    let contenidoHtml = ''
    if (datosPopUp.contenido && datosPopUp.contenido.seleccion) {
        contenidoHtml = pintarContenidoSeleccion(datosPopUp.contenido.seleccion)
    }
    else if (datosPopUp.contenido && datosPopUp.contenido.contenidoScrolleable) {
        contenidoHtml = '<div class="zonaContenidoScrolleable">\
                            <div class="contenidoScrolleable">\
                                '+ datosPopUp.contenido.contenidoScrolleable + '\
                            </div>\
                            <div class="degradadoScroll"></div>\
                        </div>'
    }
    else if (datosPopUp.contenido && datosPopUp.contenido.contenidoCentrado) {
        contenidoHtml = '<div class="zonaContenidoCentrado">\
                            '+ datosPopUp.contenido.contenidoCentrado + '\
                        </div>'
    }
    else if (datosPopUp.contenido && datosPopUp.contenido.confirmacion) {
        contenidoHtml = pintarContenidoConfirmacion(datosPopUp.contenido.confirmacion)
    }
    else if (datosPopUp.contenido && datosPopUp.contenido.conImagenGrande) {
        contenidoHtml = pintarContenidoConImagenGrande(datosPopUp.contenido.conImagenGrande)
    }
    return contenidoHtml
}

function getBotonSiguiente(datosPopUp) {
    let botonSiguienteHtml = ''
    if (datosPopUp.botonSiguiente) {
        let claseDesactivado = datosPopUp.botonSiguiente.desactivado && datosPopUp.botonSiguiente.desactivado === true ? ' desactivado' : ''
        botonSiguienteHtml += '<div class="boton siguiente' + claseDesactivado + '">' + datosPopUp.botonSiguiente.texto + '</div>'
    }
    return botonSiguienteHtml
}

function pintarContenidoSeleccion(datosSeleccion) {
    let opcionesHtml = ''
    for (let i = 0; i < datosSeleccion.opciones.length; i++) {
        let claseOpcion = ''
        let textoAux = ''
        let iconoBloqueado = ''
        if (datosSeleccion.opciones && datosSeleccion.opciones[i].tipo && datosSeleccion.opciones[i].tipo == 'proximamente') {
            claseOpcion = ' proximamente'
            textoAux = '<div class="textoAux">¡Próximamente!</div>'
        }
        else if (datosSeleccion.opciones && datosSeleccion.opciones[i].tipo && datosSeleccion.opciones[i].tipo == 'bloqueado') {
            claseOpcion = ' bloqueado'
            textoAux = '<div class="textoAux">¿Cómo lo activo?</div>'
            iconoBloqueado = '<div class="zonaIconoBloqueado">\
                                '+ svg('candado', '') + '\
                            </div>'
        }


        opcionesHtml += '\
                        <div class="opcion'+ claseOpcion + '" accion="' + datosSeleccion.opciones[i].accion + '" texto="' + datosSeleccion.opciones[i].texto + '">\
                            <div class="iconoOpcion">'+ datosSeleccion.opciones[i].icono + '</div>\
                            <div class="zonaTituloOpcion">\
                                <div class="tituloOpcion">'+ datosSeleccion.opciones[i].titulo.toUpperCase() + '</div>\
                            </div>\
                            '+ textoAux + '\
                            '+ iconoBloqueado + '\
                        </div>'
    }

    return '\
        <div class="zonaContenidoSeleccion">\
            <div class="zonaOpciones">\
                '+ opcionesHtml + '\
            </div>\
            <div class="textoExplicacion" texto="'+ datosSeleccion.textoExplicacion + '">' + datosSeleccion.textoExplicacion + '</div>\
        </div>'
}

function pintarContenidoConfirmacion(datosConfirmacion) {
    return '\
        <div class="zonaConfirmacion">\
            <div class="iconoConfirmacion">'+ datosConfirmacion.icono + '</div>\
            <div class="tituloConfirmacion">'+ datosConfirmacion.titulo + '</div>\
            <div class="textoConfirmacion">'+ datosConfirmacion.texto + '</div>\
        </div>'
}

function pintarContenidoConImagenGrande(datosConImagenGrande) {
    return '\
        <div class="zonaConImagenGrande">\
            <div class="imagenGrande" style="background-image: url('+ datosConImagenGrande.imagen + ')"></div>\
            <div class="tituloConImagenGrande">'+ datosConImagenGrande.titulo + '</div>\
            <div class="textoConImagenGrande">'+ datosConImagenGrande.texto + '</div>\
        </div>'
}

function getBarraPasosPopUp(datosPopUp) {
    let pasosPopUpHtml = ''
    if (datosPopUp.pasosPopUp && datosPopUp.pasosPopUp.pasoActual && datosPopUp.pasosPopUp.pasosTotales) {
        let porcentajePaso = (datosPopUp.pasosPopUp.pasoActual / datosPopUp.pasosPopUp.pasosTotales) * 100
        pasosPopUpHtml = '\
            <div class="pasosPopUp">\
                <div class="marcaPasos" style="width: '+ porcentajePaso + '%"></div>\
            </div>'
    }
    return pasosPopUpHtml
}


// FUNCIONES DE ACCIONES
function accionesCerrar(datosPopUp) {
    $('.popUp .cerrarPopUp').off('click');
    $('.popUp .cerrarPopUp').on('click', function () {
        if (datosPopUp.botonCerrar.opcionesCerrar) {
            if (datosPopUp.botonCerrar.opcionesCerrar.accion && typeof datosPopUp.botonCerrar.opcionesCerrar.accion === 'function') {
                datosPopUp.botonCerrar.opcionesCerrar.accion(this)
                $(this).closest('.popUp').remove()
            }
            else if (datosPopUp.botonCerrar.opcionesCerrar.modalConfirm) {
                let idPopUp = $(this).closest('.popUp').attr('id')
                generarConfirm(datosPopUp.botonCerrar.opcionesCerrar.modalConfirm, idPopUp)
            }
        }
        else {
            $(this).closest('.popUp').remove()
        }
    });
}

function generarConfirm(datosConfirm, idPopUp) {
    let confirmHtml = '<div id="tarjetaSeguridad" class="tarjetaSeguridad" idpopup="' + idPopUp + '">\
                            <div class="fondo"></div>\
                            <div class="tarjeta">\
                                <svg class="cerrarConfirm" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\
                                        viewBox="0 0 47.971 47.971" style="enable-background:new 0 0 47.971 47.971;" xml:space="preserve">\
                                    <g>\
                                        <path d="M28.228,23.986L47.092,5.122c1.172-1.171,1.172-3.071,0-4.242c-1.172-1.172-3.07-1.172-4.242,0L23.986,19.744L5.121,0.88\
                                            c-1.172-1.172-3.07-1.172-4.242,0c-1.172,1.171-1.172,3.071,0,4.242l18.865,18.864L0.879,42.85c-1.172,1.171-1.172,3.071,0,4.242\
                                            C1.465,47.677,2.233,47.97,3,47.97s1.535-0.293,2.121-0.879l18.865-18.864L42.85,47.091c0.586,0.586,1.354,0.879,2.121,0.879\
                                            s1.535-0.293,2.121-0.879c1.172-1.171,1.172-3.071,0-4.242L28.228,23.986z"/>\
                                    </g>\
                                </svg>\
                                <div class="titulo">'+ datosConfirm.titulo + '</div>\
                                <div class="zonaTexto">\
                                    <div class="texto">'+ datosConfirm.texto + '</div>\
                                </div>\
                                <div class="zonaBotones">\
                                    <div class="boton cancelar">'+ datosConfirm.botonSecundario.texto + '</div>\
                                    <div class="boton aceptar">'+ datosConfirm.botonPrimario.texto + '</div>\
                                </div>\
                            </div>\
                        </div>'

    $('#zonaPopUps').append(confirmHtml)
    $('#tarjetaSeguridad').show()

    accionesConfirm(datosConfirm)
}

function accionesConfirm(datosConfirm) {
    $('#tarjetaSeguridad .cerrarConfirm').off('click');
    $('#tarjetaSeguridad .cerrarConfirm').on('click', function () {
        $('#tarjetaSeguridad').remove()
        if (datosConfirm.accionCerrarConfirm && typeof datosConfirm.accionCerrarConfirm === 'function') {
            datosConfirm.accionCerrarConfirm(this)
        }
    });

    $('#tarjetaSeguridad .boton.cancelar').off('click');
    $('#tarjetaSeguridad .boton.cancelar').on('click', function () {
        if (datosConfirm.botonSecundario && datosConfirm.botonSecundario.accion && typeof datosConfirm.botonSecundario.accion === 'function') {
            datosConfirm.botonSecundario.accion(this)
        }
        $('#tarjetaSeguridad').remove()
    });

    $('#tarjetaSeguridad .boton.aceptar').off('click');
    $('#tarjetaSeguridad .boton.aceptar').on('click', function () {
        let idPopUp = $('#tarjetaSeguridad').attr('idpopup')
        if (datosConfirm.botonPrimario && datosConfirm.botonPrimario.accion && typeof datosConfirm.botonPrimario.accion === 'function') {
            datosConfirm.botonPrimario.accion(this)
        }
        $('#tarjetaSeguridad').remove()
        if (idPopUp) {
            $('#' + idPopUp).remove()
        }
    });
}

function accionesSiguiente(datosPopUp) {
    if (datosPopUp.botonSiguiente && datosPopUp.botonSiguiente.accion && typeof datosPopUp.botonSiguiente.accion === 'function') {
        $('#' + datosPopUp.id + ' .boton.siguiente').off('click');
        $('#' + datosPopUp.id + ' .boton.siguiente').on('click', function () {
            if (!$(this).hasClass('desactivado')) {
                $(this).addClass('desactivado')
                datosPopUp.botonSiguiente.accion(this)
            }
            else {
                if (datosPopUp.botonSiguiente.textoAlertDesactivado && datosPopUp.botonSiguiente.textoAlertDesactivado.length > 0) {
                    generarAlert('¡Atencion!', datosPopUp.botonSiguiente.textoAlertDesactivado, 'ENTENDIDO')
                }
            }
        });
    }
}

function accionesAtras(datosPopUp) {
    if (datosPopUp.botonAtras && typeof datosPopUp.botonAtras === 'function') {
        $('#' + datosPopUp.id + ' .zonaBotonAtras').off('click');
        $('#' + datosPopUp.id + ' .zonaBotonAtras').on('click', function () {
            datosPopUp.botonAtras(this)
        });
    }
}

function accionesSeleccion(datosPopUp) {
    $('.popUp .opcion').off('click')
    $('.popUp .opcion').on('click', function () {
        if (!$(this).hasClass('proximamente') && !$(this).hasClass('bloqueado')) {
            if ($(this).hasClass('marcado')) {
                $('.popUp .opcion').removeClass('marcado')
                $('.popUp .boton.siguiente').addClass('desactivado')
                $('.popUp .textoExplicacion').html($('.popUp .textoExplicacion').attr('texto'))
            }
            else {
                $('.popUp .opcion').removeClass('marcado')
                $(this).addClass('marcado')
                $('.popUp .boton.siguiente').removeClass('desactivado')
                $('.popUp .textoExplicacion').html($(this).attr('texto'))
            }
        }
    });
    $('.popUp .opcion.bloqueado .textoAux').off('click')
    $('.popUp .opcion.bloqueado .textoAux').on('click', function () {
        let datosSeleccion = datosPopUp.contenido.seleccion
        let indexOpcion = $(this).closest('.popUp').find('.opcion').index($(this).closest('.opcion'))

        if (datosSeleccion.opciones && datosSeleccion.opciones[indexOpcion].tipo && datosSeleccion.opciones[indexOpcion].tipo == 'bloqueado'
            && datosSeleccion.opciones[indexOpcion].accionInfoBloqueo && typeof datosSeleccion.opciones[indexOpcion].accionInfoBloqueo === 'function') {
            datosSeleccion.opciones[indexOpcion].accionInfoBloqueo(this)
        }

    });
}



// POPUP DE CARGA
function cargandoPopUp(textoCargando, tipoCabecera, ajaxCallEnCurso, sinCerrar) {
    let popUpCargando = ''
    let claseCabecera = tipoCabecera && tipoCabecera == 'cabeceraSinSubtitulo' ? ' cabeceraSinSubtitulo' : ''
    let cabeceraHtml = '<div class="cabeceraPopUp">\
                        </div>'
    let iconoCargando = '<svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid" class="lds-ring" style="background: none;"><circle cx="50" cy="50" ng-attr-r="{{config.radius}}" ng-attr-stroke="{{config.base}}" ng-attr-stroke-width="{{config.width}}" fill="none" r="30" stroke="rgba(90.58823529411765%,0%,54.11764705882353%,0)" stroke-width="1"></circle><circle cx="50" cy="50" ng-attr-r="{{config.radius}}" ng-attr-stroke="{{config.stroke}}" ng-attr-stroke-width="{{config.innerWidth}}" ng-attr-stroke-linecap="{{config.linecap}}" fill="none" r="30" stroke="#e61b0e" stroke-width="5" stroke-linecap="square" transform="rotate(230.059 50 50)"><animateTransform attributeName="transform" type="rotate" calcMode="linear" values="0 50 50;180 50 50;720 50 50" keyTimes="0;0.5;1" dur="1.6s" begin="0s" repeatCount="indefinite"></animateTransform><animate attributeName="stroke-dasharray" calcMode="linear" values="18.84955592153876 169.64600329384882;94.2477796076938 94.24777960769377;18.84955592153876 169.64600329384882" keyTimes="0;0.5;1" dur="1.6" begin="0s" repeatCount="indefinite"></animate></circle></svg>'
    let textoCarga = textoCargando ? textoCargando : 'Cargando datos...'
    let cerrar = !sinCerrar || sinCerrar === false ? '<div class="fondoCerrar">\
                                                            <svg class="cerrarPopUp" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"\
                                                                    viewBox="0 0 47.971 47.971" style="enable-background:new 0 0 47.971 47.971;" xml:space="preserve">\
                                                                <g>\
                                                                    <path d="M28.228,23.986L47.092,5.122c1.172-1.171,1.172-3.071,0-4.242c-1.172-1.172-3.07-1.172-4.242,0L23.986,19.744L5.121,0.88\
                                                                        c-1.172-1.172-3.07-1.172-4.242,0c-1.172,1.171-1.172,3.071,0,4.242l18.865,18.864L0.879,42.85c-1.172,1.171-1.172,3.071,0,4.242\
                                                                        C1.465,47.677,2.233,47.97,3,47.97s1.535-0.293,2.121-0.879l18.865-18.864L42.85,47.091c0.586,0.586,1.354,0.879,2.121,0.879\
                                                                        s1.535-0.293,2.121-0.879c1.172-1.171,1.172-3.071,0-4.242L28.228,23.986z"/>\
                                                                </g>\
                                                            </svg>\
                                                        </div>' : ''

    popUpCargando += '<div id="cargandoPopUp" class="popUp cargando conCabecera' + claseCabecera + '">\
                    <div class="fondo"></div>\
                    <div class="tarjeta">\
                        '+ cerrar + '\
                        <div class="cabeceraPopUp">\
                            <div class="imagenCabecera"></div>\
                            <div class="tituloCabecera"></div>\
                            <div class="subtituloCabeceraPopUp">\
                                <div class="iconoSubtituloCabeceraPopUp"></div>\
                                <div class="textoSubtituloCabecera"></div>\
                            </div>\
                        </div>\
                        <div class="contenidoPopUp">\
                            <div class="zonaContenidoCentrado">\
                                '+ iconoCargando + '\
                                <div class="textoCargando">'+ textoCarga + '</div>\
                            </div>\
                        </div>\
                        </div>\
                    </div>\
                 </div>'

    $('#zonaPopUps').append(popUpCargando)
    $('#cargandoPopUp').show()

    accionesPopUpCargando(ajaxCallEnCurso)
}

function accionesPopUpCargando(ajaxCallEnCurso) {
    $('.popUp .cerrarPopUp').off('click');
    $('.popUp .cerrarPopUp').on('click', function () {
        $(this).closest('.popUp').remove()

        if (ajaxCallEnCurso) {
            ajaxCallEnCurso.abort()
        }
    });
}


function generarAlert(tituloAlert, textoAlert, textoBotonAceptar, callbackAceptar, clase) {
    let claseAlert = clase && clase.length > 0 ? ' ' + clase : ''
    let currentAlerts = $('.tarjetaSeguridad.alert').length
    let alertHtml = '<div id="tarjetaAlert" class="tarjetaSeguridad alert' + claseAlert + '" numalert="' + (currentAlerts + 1) + '">\
                            <div class="fondo"></div>\
                            <div class="tarjeta">\
                                <div class="titulo">'+ tituloAlert + '</div>\
                                <div class="zonaTexto">\
                                    <div class="texto">'+ textoAlert + '</div>\
                                </div>\
                                <div class="zonaBotones">\
                                    <div class="boton aceptar">'+ textoBotonAceptar + '</div>\
                                </div>\
                            </div>\
                        </div>'

    $('#zonaPopUps').append(alertHtml)
    $('#tarjetaAlert[numalert="' + (currentAlerts + 1) + '"]').show()

    accionesAlert(callbackAceptar)
}

function accionesAlert(callbackAceptar) {
    $('#tarjetaAlert .boton.aceptar').off('click');
    $('#tarjetaAlert .boton.aceptar').on('click', function () {
        $(this).closest('.tarjetaSeguridad').remove()
        if (callbackAceptar && typeof callbackAceptar === 'function') {
            callbackAceptar(this)
        }
    });
}
