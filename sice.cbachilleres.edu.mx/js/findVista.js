$(document).ready(function () {

    //convierte a mayúsculas el texto de entrada en el input text
    $(document).on('change', 'input:text',function () {
        $(this).val($(this).val().toUpperCase());
    });

    //muestra el resto del formulario dinamicamente
    $(document).on('change','#selBusca', function () {
        let valor = $(this).val();

        $.ajax({
            type: "POST",
            url: "/ajax-completa",
            data: {valor:valor,caso:'selectBusca'},
            success: function (response) {
                result = jQuery.parseJSON(response);
                $('#ajaxSel').html(result.mensaje);
            }
        });
    });

    //muestra  modal
    $(document).on('click','#aceptar', function (e) {
        e.preventDefault();
        let cap = grecaptcha.getResponse();
        let valor = $('#selBusca').val();
        let caso = null;
        let variable = null;
        if (valor == 1) {
            caso = 'Curp';
            variable = $('#curp').val();
        } else {
            caso = 'Matricula'
            variable = $('#matricula').val();
        }
        $.ajax({
            type: "POST",
            url: "/ajax-busca",
            data: {cap:cap,variable:variable,caso:'buscaPor' + caso},
            success: function (response) {
                result = jQuery.parseJSON(response);
                if (result.error) {
                    $('#curp').val('');
                    $('#tituloModal').html(result.titulo);
                    $('#mensajeModal').html(result.mensaje);
                    $('#alerta_modal').modal('show');
                } else {
                    $('#curp').val('');
                    window.location.href = result.url;
                }
            }
        });

    });

    //cierra modal
    $(document).on('click','#cerrarModal', function (e) {
        //console.log('Botón cerrarModal clickeado');
        e.preventDefault();
        //location.reload();
        $('#alerta_modal').modal('hide'); // Cierra el modal (reemplaza 'myModal' con el ID de tu modal)
    });
});
