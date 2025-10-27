(function($) {
    'use strict';
    
   
    $(function() { 
        
        // --- INICIALIZACIÓN Y MANEJO DEL MODAL ---
        const $calculatorModal = $('#calculator-modal');
        const openBtn = $('#open-calculator-btn');

        openBtn.on('click', function() {
            $calculatorModal.modal('show');
        });

        // Manejo de todos los botones de cerrar
        $calculatorModal.on('click', '[data-dismiss="modal"], .close, .btn-secondary', function() {
             $calculatorModal.modal('hide');
        });
        
        // --- Lógica de Cálculo ---
        const calculateBtn = $('#calculate-btn');
        const areaInput = $('#area-input');
        const resultsDiv = $('#results');

        calculateBtn.on('click', function() {
            const areaTotal = parseFloat(areaInput.val());

            if (isNaN(areaTotal) || areaTotal <= 0) {
                resultsDiv.html('<div class="alert alert-danger" role="alert">Por favor, ingrese un área válida.</div>');
                return;
            }

            const areaPlaca1 = 1.20 * 0.60;
            const areaPlaca2 = 1.07 * 0.47;

            const cantidadPlaca1 = Math.ceil(areaTotal / areaPlaca1);
            const cantidadPlaca2 = Math.ceil(areaTotal / areaPlaca2);

            resultsDiv.html(`
                <h5>Resultados:</h5>
                <p>Para cubrir ${areaTotal.toFixed(2)} m², se necesitan:</p>
                <ul>
                    <li><strong>${cantidadPlaca1}</strong> placas de 1.20m x 0.60m</li>
                    <li><strong>${cantidadPlaca2}</strong> placas de 1.07m x 0.47m</li>
                </ul>
            `);
        });
    });
})(jQuery);
