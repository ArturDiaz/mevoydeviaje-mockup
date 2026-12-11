// Mi cuenta (pages/CustomerInfo.html y pages/OrderHistory.html). Sin backend:
// - Perfil: llena los selects de dia/anio de nacimiento; "Guardar" valida con el
//   navegador y solo muestra el aviso "Datos guardados".
// - Ordenes: "Pedidos de" filtra las tarjetas por su data-fecha (YYYY-MM-DD).
// - Detalle de pedido: arma OrderDetails.html?id=<numero> con window.ORDERS (orders-data.js).
(function () {
    // ---- Perfil ----
    var form = document.querySelector('[data-account-form]');
    if (form) {
        var dia = form.querySelector('[data-dob-dia]');
        var anio = form.querySelector('[data-dob-anio]');
        for (var d = 1; d <= 31; d++) dia.add(new Option(d, d));
        for (var a = new Date().getFullYear(); a >= 1916; a--) anio.add(new Option(a, a));

        var guardado = form.querySelector('[data-account-guardado]');
        var timer;
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!form.reportValidity()) return;
            guardado.hidden = false;
            clearTimeout(timer);
            timer = setTimeout(function () { guardado.hidden = true; }, 3000);
        });
        form.addEventListener('input', function () { guardado.hidden = true; });
    }

    // ---- Ordenes ----
    var periodo = document.querySelector('[data-order-periodo]');
    if (periodo) {
        var DIAS = { day: 1, week: 7, month: 30, halfyear: 182, year: 365 };
        var items = document.querySelectorAll('[data-order-list] .order-item');
        var vacio = document.querySelector('[data-order-vacio]');

        periodo.addEventListener('change', function () {
            var limite = DIAS[periodo.value];
            var desde = limite ? Date.now() - limite * 864e5 : -Infinity;
            var visibles = 0;
            items.forEach(function (item) {
                var ok = new Date(item.dataset.fecha + 'T00:00:00').getTime() >= desde;
                // .order-item tiene utilidades de display (flex-c), por eso no basta [hidden]
                item.style.display = ok ? '' : 'none';
                if (ok) visibles++;
            });
            vacio.hidden = visibles > 0;
        });
    }

    // ---- Detalle de pedido (OrderDetails.html?id=<numero>, datos en orders-data.js) ----
    var detalle = document.querySelector('[data-od]');
    if (detalle) {
        var id = new URLSearchParams(location.search).get('id');
        var o = window.ORDERS && window.ORDERS[id];
        var $ = function (k) { return document.querySelector('[data-od-' + k + ']'); };

        if (!o) {
            // [data-od] tiene utilidades de display (flex-c/grid): no basta [hidden]
            detalle.style.display = 'none';
            $('noexiste').hidden = false;
            return;
        }

        var ESTADOS = {
            pendiente: { texto: 'Pendiente', color: 'c-orange', badge: 'badge-orange', icono: '#i-time' },
            completa: { texto: 'Completa', color: 'c-green', badge: 'badge-green', icono: '#i-checkmark' },
            cancelado: { texto: 'Cancelado', color: 'c-red', badge: 'badge-red', icono: '#i-close' }
        };
        var est = ESTADOS[o.estado];
        var dinero = function (n) {
            return o.moneda + (o.moneda === '$' ? '' : ' ') + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        };
        var total = o.subtotal - o.descuento;
        var li = function (html) { var el = document.createElement('li'); el.innerHTML = html; return el; };

        document.title = o.titulo + ' - Pedido ' + id + ' | Mevoydeviaje.com';
        $('resumen').classList.add(est.badge);
        $('resumen-icono').setAttribute('xlink:href', est.icono);
        $('numero').textContent = id;
        $('fecha').textContent = new Date(o.fecha).toLocaleDateString('es-PE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        $('estado').textContent = est.texto;
        $('total').textContent = dinero(total);

        $('img').src = o.img;
        $('img').alt = o.titulo;
        $('tipo').textContent = o.tipo === 'vuelo' ? 'Boleto aéreo · Ida y vuelta' : 'Paquete';
        $('titulo').textContent = o.titulo;
        if (o.tipo === 'vuelo') {
            $('atributos').append(li('Reserva <b>' + o.localizador + '</b>'));
            var fd = window.FLIGHT_DETAILS;
            if (fd && fd[o.localizador]) {
                // Detalle completo (mismo que Checkout): las lineas "Ida/Vuelta" sobrarian
                var cont = $('vuelo').querySelector('[data-flight-detail]');
                cont.dataset.flightDetail = o.localizador;
                fd.render($('vuelo'));
                $('vuelo').hidden = false;
            } else {
                o.tramos.forEach(function (t) { $('atributos').append(li(t[0] + ': ' + t[1])); });
            }
        } else {
            o.atributos.forEach(function (a) { $('atributos').append(li('<span class="c-scale-500">' + a[0] + ':</span> ' + a[1])); });
        }
        o.pasajeros.forEach(function (p, i) {
            $('pasajeros').append(li('<span class="flex-r ai-c gap-1"><svg class="bs-icon m-0"><use xlink:href="#i-user"></use></svg>' + p + ' <em class="text-2.5">(Pasajero ' + (i + 1) + ')</em></span>'));
        });
        $('precio').textContent = dinero(o.subtotal);
        $('subtotal-item').textContent = dinero(o.subtotal);
        $('pago').textContent = o.pago;

        $('subtotal').textContent = dinero(o.subtotal);
        $('impuestos').textContent = dinero(0);
        if (o.descuento) {
            $('descuento').textContent = '-' + dinero(o.descuento);
            $('descuento-fila').hidden = false;
        }
        $('total-final').textContent = dinero(total);

        $('imprimir').addEventListener('click', function () { window.print(); });
    }
})();
