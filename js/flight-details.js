// Detalle de cada boleto aereo (itinerario con escalas, tarifa, condiciones y equipaje),
// por localizador. Una sola fuente para:
// - pages/Checkout.html: acordeon "Detalle" de cada item ([data-flight-detail="<loc>"])
// - pages/OrderDetails.html: detalle del vuelo del pedido (via js/account.js)
// Rutas de imagen relativas a pages/. Llenar con FLIGHT_DETAILS.render(contenedor).
window.FLIGHT_DETAILS = {
    'ASJB8M': `
<div class="flex-c lg:grid cl-2 gap-4 mb-3 mt-4 border-r-3">
    <div class="flex-c gap-5">
        <div class="flex-c gap-3">
            <span class="text-3 c-scale-500"><b class="c-primary">Ida</b> · mié 18 dic 2026 · Directo · 1h 30m</span>
            <div class="flex-c">
            <div class="itinerary-stop">
                <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                <div class="flex-c pb-2">
                    <span class="text-3.5 font-bold">06:15 · Lima (LIM)</span>
                    <span class="text-3 c-scale-500">Aeropuerto Internacional Jorge Chávez</span>
                </div>
            </div>
            <div class="itinerary-connector">
                <div class="itinerary-marker"><span class="line-vertical-itinerary"></span></div>
                <div class="itinerary-connector-body">
                    <div class="flex-r ai-c gap-2">
                        <img class="i-logos" src="../img/JZ.png" alt="JetSMART">
                        <div class="flex-c">
                            <span class="text-3">JetSMART · JZ 7012</span>
                            <span class="text-3 c-scale-500">Airbus A320 · Duración 1h 30m</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="itinerary-stop pt-2">
                <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                <div class="flex-c">
                    <span class="text-3.5 font-bold">07:45 · Arequipa (AQP)</span>
                    <span class="text-3 c-scale-500">Aeropuerto Internacional Rodríguez Ballón</span>
                </div>
            </div>
            </div>
        </div>
        <div class="line-horizontal"></div>
        <div class="flex-c gap-3">
            <span class="text-3 c-scale-500"><b class="c-primary">Vuelta</b> · jue 26 dic 2026 · Directo · 1h 25m</span>
            <div class="flex-c">
            <div class="itinerary-stop">
                <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                <div class="flex-c pb-2">
                    <span class="text-3.5 font-bold">19:40 · Arequipa (AQP)</span>
                    <span class="text-3 c-scale-500">Aeropuerto Internacional Rodríguez Ballón</span>
                </div>
            </div>
            <div class="itinerary-connector">
                <div class="itinerary-marker"><span class="line-vertical-itinerary"></span></div>
                <div class="itinerary-connector-body">
                    <div class="flex-r ai-c gap-2">
                        <img class="i-logos" src="../img/JZ.png" alt="JetSMART">
                        <div class="flex-c">
                            <span class="text-3">JetSMART · JZ 7019</span>
                            <span class="text-3 c-scale-500">Airbus A321 · Duración 1h 25m</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="itinerary-stop pt-2">
                <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                <div class="flex-c">
                    <span class="text-3.5 font-bold">21:05 · Lima (LIM)</span>
                    <span class="text-3 c-scale-500">Aeropuerto Internacional Jorge Chávez</span>
                </div>
            </div>
            </div>
        </div>
    </div>
    <div class="flex-c gap-5">
        <div class="flex-c gap-2">
            <span class="text-3 c-scale-500">Tarifa</span>
            <span class="flex-r ai-c gap-2">
                <span class="text-3 badge badge-blue uppercase w-fit">Basic</span>
                <span class="text-3">Cabina Económica</span>
            </span>
            <!-- Condiciones (mismos datos que el modal de tarifas de AirSearch): check = incluido, $ = con costo, x = no aplica -->
            <span class="flex-c gap-2 mt-1">
                <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 mx-0.5 text-3.5"><use xlink:href="#i-dolar"></use></svg>Cambio de fecha · Penalidad de US$ 100</span>
                <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 mx-0.5 text-3.5"><use xlink:href="#i-dolar"></use></svg>Selección de asiento · Con costo extra</span>
                <span class="flex-r ai-c gap-2 text-3 c-scale-400"><svg class="bs-icon m-0 mx-0.5 text-3.5"><use xlink:href="#i-close"></use></svg>Cancelación · No reembolsable</span>
                <span class="text-2.5 c-scale-400">Las penalidades son cargos de la aerolínea y no incluyen los cargos por servicio.</span>
            </span>
        </div>
        <div class="flex-c gap-2">
            <span class="text-3 c-scale-500">Equipaje por pasajero</span>
            <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 text-4.5 c-primary"><use xlink:href="#i-mochila"></use></svg>Artículo personal (mochila) · Incluido</span>
            <span class="flex-r ai-c gap-2 text-3 c-scale-400"><svg class="bs-icon m-0 text-4.5"><use xlink:href="#i-maleta-mano"></use></svg>Maleta de mano · No incluida</span>
            <span class="flex-r ai-c gap-2 text-3 c-scale-400"><svg class="bs-icon m-0 text-4.5"><use xlink:href="#i-bodega"></use></svg>Maleta en bodega · No incluida</span>
        </div>
    </div>
</div>
`,
    'AZMT7T': `
<div class="flex-c lg:grid cl-2 gap-4 mb-3 mt-4 border-r-3">
    <div class="flex-c gap-5">
        <div class="flex-c gap-3">
            <span class="text-3 c-scale-500"><b class="c-primary">Ida</b> · vie 9 ene 2027 · 1 escala · 3h 15m</span>
            <!-- Tramo con escala: mismo timeline que el modal "Itinerario" de AirSearch
                 (.itinerary-stop / .itinerary-connector, ver styles.css) -->
            <div class="flex-c">
                <div class="itinerary-stop">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c pb-2">
                        <span class="text-3.5 font-bold">08:30 · Lima (LIM)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional Jorge Chávez</span>
                    </div>
                </div>
                <div class="itinerary-connector">
                    <div class="itinerary-marker"><span class="line-vertical-itinerary"></span></div>
                    <div class="itinerary-connector-body">
                        <div class="flex-r ai-c gap-2">
                            <img class="i-logos" src="../img/LA.png" alt="LATAM Airlines">
                            <div class="flex-c">
                                <span class="text-3">LATAM Airlines · LA 2073</span>
                                <span class="text-3 c-scale-500">Airbus A320 · Duración 1h 15m</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="itinerary-stop pt-2">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c pb-2">
                        <span class="text-3.5 font-bold">09:45 · Cusco (CUZ)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional Alejandro Velasco Astete</span>
                    </div>
                </div>
                <div class="itinerary-connector gap-0">
                    <div class="itinerary-marker hidden"></div>
                    <div class="itinerary-connector-body flex-c jc-c">
                        <span class="badge badge-orange flex-r ai-c gap-1 w-fit"><svg class="bs-icon"><use xlink:href="#i-time"></use></svg>Escala en Cusco · 1h 10m</span>
                    </div>
                </div>
                <div class="itinerary-stop pt-2">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c pb-2">
                        <span class="text-3.5 font-bold">10:55 · Cusco (CUZ)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional Alejandro Velasco Astete</span>
                    </div>
                </div>
                <div class="itinerary-connector">
                    <div class="itinerary-marker"><span class="line-vertical-itinerary"></span></div>
                    <div class="itinerary-connector-body">
                        <div class="flex-r ai-c gap-2">
                            <img class="i-logos" src="../img/LA.png" alt="LATAM Airlines">
                            <div class="flex-c">
                                <span class="text-3">LATAM Airlines · LA 2075</span>
                                <span class="text-3 c-scale-500">Airbus A319 · Duración 50m</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="itinerary-stop pt-2">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c">
                        <span class="text-3.5 font-bold">11:45 · Puerto Maldonado (PEM)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional Padre Aldámiz</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="line-horizontal"></div>
        <div class="flex-c gap-3">
            <span class="text-3 c-scale-500"><b class="c-primary">Vuelta</b> · vie 16 ene 2027 · Directo · 2h 00m</span>
            <div class="flex-c">
            <div class="itinerary-stop">
                <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                <div class="flex-c pb-2">
                    <span class="text-3.5 font-bold">11:20 · Puerto Maldonado (PEM)</span>
                    <span class="text-3 c-scale-500">Aeropuerto Internacional Padre Aldámiz</span>
                </div>
            </div>
            <div class="itinerary-connector">
                <div class="itinerary-marker"><span class="line-vertical-itinerary"></span></div>
                <div class="itinerary-connector-body">
                    <div class="flex-r ai-c gap-2">
                        <img class="i-logos" src="../img/LA.png" alt="LATAM Airlines">
                        <div class="flex-c">
                            <span class="text-3">LATAM Airlines · LA 2076</span>
                            <span class="text-3 c-scale-500">Airbus A319 · Duración 2h 00m</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="itinerary-stop pt-2">
                <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                <div class="flex-c">
                    <span class="text-3.5 font-bold">13:20 · Lima (LIM)</span>
                    <span class="text-3 c-scale-500">Aeropuerto Internacional Jorge Chávez</span>
                </div>
            </div>
            </div>
        </div>
    </div>
    <div class="flex-c gap-5">
        <div class="flex-c gap-2">
            <span class="text-3 c-scale-500">Tarifa</span>
            <span class="flex-r ai-c gap-2">
                <span class="text-3 badge badge-blue uppercase w-fit">Light</span>
                <span class="text-3">Cabina Económica</span>
            </span>
            <!-- Condiciones (mismos datos que el modal de tarifas de AirSearch): check = incluido, $ = con costo, x = no aplica -->
            <span class="flex-c gap-2 mt-1">
                <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 mx-0.5 text-3.5"><use xlink:href="#i-dolar"></use></svg>Cambio de fecha · Penalidad de US$ 100</span>
                <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 mx-0.5 text-3.5"><use xlink:href="#i-dolar"></use></svg>Selección de asiento · Con costo extra</span>
                <span class="flex-r ai-c gap-2 text-3 c-scale-400"><svg class="bs-icon m-0 mx-0.5 text-3.5"><use xlink:href="#i-close"></use></svg>Cancelación · No reembolsable</span>
                <span class="text-2.5 c-scale-400">Las penalidades son cargos de la aerolínea y no incluyen los cargos por servicio.</span>
            </span>
        </div>
        <div class="flex-c gap-2">
            <span class="text-3 c-scale-500">Equipaje por pasajero</span>
            <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 text-4.5 c-primary"><use xlink:href="#i-mochila"></use></svg>Artículo personal (mochila) · Incluido</span>
            <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 text-4.5 c-primary"><use xlink:href="#i-maleta-mano"></use></svg>Maleta de mano 10 kg · Incluida</span>
            <span class="flex-r ai-c gap-2 text-3 c-scale-400"><svg class="bs-icon m-0 text-4.5"><use xlink:href="#i-bodega"></use></svg>Maleta en bodega · No incluida</span>
        </div>
    </div>
</div>
`,
    'BQX4LP': `
<div class="flex-c lg:grid cl-2 gap-4 mb-3 mt-4 border-r-3">
    <div class="flex-c gap-5">
        <div class="flex-c gap-3">
            <span class="text-3 c-scale-500"><b class="c-primary">Ida</b> · vie 13 feb 2027 · 1 escala · 5h 20m</span>
            <div class="flex-c">
                <div class="itinerary-stop">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c pb-2">
                        <span class="text-3.5 font-bold">06:10 · Lima (LIM)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional Jorge Chávez</span>
                    </div>
                </div>
                <div class="itinerary-connector">
                    <div class="itinerary-marker"><span class="line-vertical-itinerary"></span></div>
                    <div class="itinerary-connector-body">
                        <div class="flex-r ai-c gap-2">
                            <img class="i-logos" src="../img/LA.png" alt="LATAM Airlines">
                            <div class="flex-c">
                                <span class="text-3">LATAM Airlines · LA 2470</span>
                                <span class="text-3 c-scale-500">Airbus A320 · Duración 2h 05m</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="itinerary-stop pt-2">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c pb-2">
                        <span class="text-3.5 font-bold">08:15 · Bogotá (BOG)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional El Dorado</span>
                    </div>
                </div>
                <div class="itinerary-connector gap-0">
                    <div class="itinerary-marker hidden"></div>
                    <div class="itinerary-connector-body flex-c jc-c">
                        <span class="badge badge-orange flex-r ai-c gap-1 w-fit"><svg class="bs-icon"><use xlink:href="#i-time"></use></svg>Escala en Bogotá · 1h 00m</span>
                    </div>
                </div>
                <div class="itinerary-stop pt-2">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c pb-2">
                        <span class="text-3.5 font-bold">09:15 · Bogotá (BOG)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional El Dorado</span>
                    </div>
                </div>
                <div class="itinerary-connector">
                    <div class="itinerary-marker"><span class="line-vertical-itinerary"></span></div>
                    <div class="itinerary-connector-body">
                        <div class="flex-r ai-c gap-2">
                            <img class="i-logos" src="../img/LA.png" alt="LATAM Airlines">
                            <div class="flex-c">
                                <span class="text-3">LATAM Airlines · LA 1543</span>
                                <span class="text-3 c-scale-500">Boeing 787-9 · Duración 2h 15m</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="itinerary-stop pt-2">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c">
                        <span class="text-3.5 font-bold">12:45 · Miami (MIA)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional de Miami</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="line-horizontal"></div>
        <div class="flex-c gap-3">
            <span class="text-3 c-scale-500"><b class="c-primary">Vuelta</b> · sáb 21 feb 2027 · 1 escala · 6h 35m</span>
            <div class="flex-c">
                <div class="itinerary-stop">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c pb-2">
                        <span class="text-3.5 font-bold">14:30 · Miami (MIA)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional de Miami</span>
                    </div>
                </div>
                <div class="itinerary-connector">
                    <div class="itinerary-marker"><span class="line-vertical-itinerary"></span></div>
                    <div class="itinerary-connector-body">
                        <div class="flex-r ai-c gap-2">
                            <img class="i-logos" src="../img/LA.png" alt="LATAM Airlines">
                            <div class="flex-c">
                                <span class="text-3">LATAM Airlines · LA 1544</span>
                                <span class="text-3 c-scale-500">Boeing 787-9 · Duración 3h 20m</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="itinerary-stop pt-2">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c pb-2">
                        <span class="text-3.5 font-bold">16:50 · Bogotá (BOG)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional El Dorado</span>
                    </div>
                </div>
                <div class="itinerary-connector gap-0">
                    <div class="itinerary-marker hidden"></div>
                    <div class="itinerary-connector-body flex-c jc-c">
                        <span class="badge badge-orange flex-r ai-c gap-1 w-fit"><svg class="bs-icon"><use xlink:href="#i-time"></use></svg>Escala en Bogotá · 1h 10m</span>
                    </div>
                </div>
                <div class="itinerary-stop pt-2">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c pb-2">
                        <span class="text-3.5 font-bold">18:00 · Bogotá (BOG)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional El Dorado</span>
                    </div>
                </div>
                <div class="itinerary-connector">
                    <div class="itinerary-marker"><span class="line-vertical-itinerary"></span></div>
                    <div class="itinerary-connector-body">
                        <div class="flex-r ai-c gap-2">
                            <img class="i-logos" src="../img/LA.png" alt="LATAM Airlines">
                            <div class="flex-c">
                                <span class="text-3">LATAM Airlines · LA 2471</span>
                                <span class="text-3 c-scale-500">Airbus A320 · Duración 2h 05m</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="itinerary-stop pt-2">
                    <div class="itinerary-marker"><span class="itinerary-dot"></span></div>
                    <div class="flex-c">
                        <span class="text-3.5 font-bold">20:05 · Lima (LIM)</span>
                        <span class="text-3 c-scale-500">Aeropuerto Internacional Jorge Chávez</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="flex-c gap-5">
        <div class="flex-c gap-2">
            <span class="text-3 c-scale-500">Tarifa</span>
            <span class="flex-r ai-c gap-2">
                <span class="text-3 badge badge-blue uppercase w-fit">Plus</span>
                <span class="text-3">Cabina Económica</span>
            </span>
            <!-- Condiciones (mismos datos que el modal de tarifas de AirSearch): check = incluido, $ = con costo, x = no aplica -->
            <span class="flex-c gap-2 mt-1">
                <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 mx-0.5 text-3.5 c-primary"><use xlink:href="#i-checkmark"></use></svg>Cambio de fecha · Sin costo extra</span>
                <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 mx-0.5 text-3.5 c-primary"><use xlink:href="#i-checkmark"></use></svg>Selección de asiento · Sin costo extra</span>
                <span class="flex-r ai-c gap-2 text-3 c-scale-400"><svg class="bs-icon m-0 mx-0.5 text-3.5"><use xlink:href="#i-close"></use></svg>Cancelación · No reembolsable</span>
                <span class="text-2.5 c-scale-400">Las penalidades son cargos de la aerolínea y no incluyen los cargos por servicio.</span>
            </span>
        </div>
        <div class="flex-c gap-2">
            <span class="text-3 c-scale-500">Equipaje por pasajero</span>
            <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 text-4.5 c-primary"><use xlink:href="#i-mochila"></use></svg>Artículo personal (mochila) · Incluido</span>
            <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 text-4.5 c-primary"><use xlink:href="#i-maleta-mano"></use></svg>Maleta de mano 10 kg · Incluida</span>
            <span class="flex-r ai-c gap-2 text-3"><svg class="bs-icon m-0 text-4.5 c-primary"><use xlink:href="#i-bodega"></use></svg>Maleta en bodega 23 kg · Incluida</span>
        </div>
    </div>
</div>
`,
};

// Llena cada [data-flight-detail] con el detalle de su localizador
window.FLIGHT_DETAILS.render = function (raiz) {
    (raiz || document).querySelectorAll('[data-flight-detail]').forEach(function (el) {
        var html = window.FLIGHT_DETAILS[el.dataset.flightDetail];
        if (html) el.innerHTML = html;
    });
};
// Se ejecuta al cargar (al final del body): en Checkout los contenedores ya existen y se
// llenan antes del pase de DOMContentLoaded de scriptCss.js, sin parpadeo. En OrderDetails
// el contenedor lo crea account.js despues, y este llama a render() de nuevo.
window.FLIGHT_DETAILS.render();
