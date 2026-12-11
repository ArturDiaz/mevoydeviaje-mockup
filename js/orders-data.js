// Datos de ejemplo de las ordenes de "Mi cuenta" (los mismos 8 pedidos de
// pages/OrderHistory.html), por numero de pedido. Los usa js/account.js para armar
// pages/OrderDetails.html?id=<numero>. Sin backend: nombres y montos son de ejemplo.
// - estado: 'pendiente' | 'completa' | 'cancelado'
// - tipo 'vuelo': localizador + tramos (ida/vuelta); tipo 'paquete': atributos [etiqueta, valor]
window.ORDERS = {
    '244360881783': {
        tipo: 'vuelo', titulo: 'Vuelo a Miami', img: '../img/vuelos/miami_350x350.webp',
        estado: 'pendiente', fecha: '2026-12-09T12:13:55', localizador: 'BQX4LP',
        tramos: [['Ida', 'LIM - MIA'], ['Vuelta', 'MIA - LIM']],
        pasajeros: ['Admin Smith'], moneda: '$', subtotal: 142.44, descuento: 0,
        pago: 'Tarjeta de crédito / debito'
    },
    '239447448674': {
        tipo: 'vuelo', titulo: 'Vuelo a Puerto Maldonado', img: 'https://www.mevoydeviaje.com/images/thumbs/0000130_boleto-aereo_80.png',
        estado: 'cancelado', fecha: '2026-12-09T10:50:47', localizador: 'AZMT7T',
        tramos: [['Ida', 'LIM - PEM'], ['Vuelta', 'PEM - LIM']],
        pasajeros: ['Admin Smith'], moneda: '$', subtotal: 679.92, descuento: 0,
        pago: 'Pago efectivo / Banca por internet'
    },
    '340317088570': {
        tipo: 'vuelo', titulo: 'Vuelo a Arequipa', img: '../img/vuelos/arequipa_350x350.webp',
        estado: 'completa', fecha: '2026-11-30T01:07:15', localizador: 'ASJB8M',
        tramos: [['Ida', 'LIM - AQP'], ['Vuelta', 'AQP - LIM']],
        pasajeros: ['Admin Smith'], moneda: '$', subtotal: 133.90, descuento: 0,
        pago: 'Tarjeta de crédito / debito'
    },
    '814509619726': {
        tipo: 'paquete', titulo: 'Punta Cana - Caribe Deluxe Princess', img: 'https://www.mevoydeviaje.com/images/thumbs/0000758_punta-cana-caribe-deluxe-princess_80.webp',
        estado: 'pendiente', fecha: '2026-08-15T12:21:49',
        atributos: [['Fechas de viaje', 'Ida 30/12/26 - Vuelta 03/01/27'], ['Hotel', 'Hotel Caribe Deluxe Princess'], ['Régimen', 'Todo incluido'], ['Habitación', 'Habitación doble']],
        pasajeros: ['Admin Smith', 'Ana Pérez'], moneda: '$', subtotal: 3310.00, descuento: 200.00,
        pago: 'Pago efectivo / Banca por internet'
    },
    '810815228110': {
        tipo: 'paquete', titulo: 'Buenos Aires - Hotel Madero', img: 'https://www.mevoydeviaje.com/images/thumbs/0000834_buenos-aires-hotel-madero_80.webp',
        estado: 'pendiente', fecha: '2026-08-15T11:20:17',
        atributos: [['Fechas de viaje', 'Ida 30/12/26 - Vuelta 03/01/27'], ['Hotel', 'Hotel Madero'], ['Régimen', 'Desayunos incluidos'], ['Habitación', 'Habitación doble']],
        pasajeros: ['Admin Smith', 'Ana Pérez'], moneda: '$', subtotal: 1890.00, descuento: 160.00,
        pago: 'Pago efectivo / Banca por internet'
    },
    '003156521409': {
        tipo: 'paquete', titulo: 'Aruba - Eagle Aruba Resort', img: 'https://www.mevoydeviaje.com/images/thumbs/0000268_aruba-eagle-aruba-resort-copiar_80.png',
        estado: 'completa', fecha: '2026-07-02T09:52:37',
        atributos: [['Fechas de viaje', 'Del 30 dic. 2026 al 03 ene. 2027'], ['Habitación', 'Habitación doble']],
        pasajeros: ['Admin Smith', 'Ana Pérez'], moneda: 'S/', subtotal: 7.02, descuento: 0,
        pago: 'Pago efectivo / Banca por internet'
    },
    '002612697743': {
        tipo: 'paquete', titulo: 'Cyber Curazao', img: 'https://www.mevoydeviaje.com/images/thumbs/0000221_cyber-curazao-copiar_80.png',
        estado: 'completa', fecha: '2026-06-30T17:51:26',
        atributos: [['Fechas de viaje', 'Ida 30/12/26 - Vuelta 03/01/27'], ['Habitación', 'Habitación doble']],
        pasajeros: ['Admin Smith', 'Ana Pérez'], moneda: 'S/', subtotal: 35.12, descuento: 0,
        pago: 'Tarjeta de crédito / debito'
    },
    '002792466081': {
        tipo: 'paquete', titulo: 'Buenos Aires - Dora Hotel', img: 'https://www.mevoydeviaje.com/images/thumbs/0000215_buenos-aires-dora-hotel-copiar_80.png',
        estado: 'completa', fecha: '2026-06-25T16:38:43',
        atributos: [['Fechas de viaje', 'Ida 30/12/26 - Vuelta 03/01/27'], ['Habitación', 'Habitación doble']],
        pasajeros: ['Admin Smith', 'Ana Pérez'], moneda: 'S/', subtotal: 35.12, descuento: 0,
        pago: 'Tarjeta de crédito / debito'
    }
};
