// Proyecto 201: opción completa (A, modelo "201 OPCION A completa") y opción simple (B, "201 OPCION B simple").
const AB = (a, b) => ({ t: 'Opción', a: 'Completa', as: 'opción A', opts: [{ img: b, n: 'Simple', s: 'opción B' }] });
const R = 1.637; // proporción de las vistas

module.exports = {
  tipo: 'SUITE',
  fondo: 'fondo_pana.jpg',

  opciones: [
    { z: 'Opción A', t: 'Completa',
      p: 'Renovamos la suite completa: respaldo nuevo, varillado de madera, luz indirecta y mobiliario nuevo en el living.',
      items: [
        '<b>Paredes:</b> todas empapeladas con papel Muresco Colección 137 Room, Lienzo Pampa 7866/1 (rollo 0,52 × 10 m).',
        '<b>Tapizados:</b> respaldo alto en panne verde inglés; sofá y sillones en tonos neutros, con almohadones verdes y lima.',
        '<b>Mobiliario:</b> varillado en Sándalo en el respaldo, rack TV giratorio que separa dormitorio y living, escritorio a medida con tapa en Safari y varillado, sofá y sillones nuevos y mesas de luz Calvin.',
        '<b>Iluminación:</b> gargantas LED de luz cálida en la pared de la cama, en las cortinas y en el pasillo de ingreso.',
        '<b>Cuadros:</b> fotos de Neuquén en blanco y negro con marco negro fino; en el living, el Lago Traful con passepartout.',
        '<b>Cortinas:</b> blackout en blanco roto en el dormitorio, hasta el cielo raso; en el living, voile con textura de gasa en dos paños y persiana exterior de aluminio.'
      ] },
    { z: 'Opción B', t: 'Simple',
      p: 'Conservamos la estructura existente y la renovamos con papel, pintura, tapizados y piezas puntuales.',
      items: [
        '<b>Paredes:</b> papel Muresco Cumaru 3112 (crema, oliva claro y celeste agua) en la pared de la cama y en la pared de los sillones, del living hasta el ingreso. El resto, pintado en un tono piedra clara sacado del mismo papel.',
        '<b>Tapizados:</b> respaldo, sommier y sillones existentes retapizados en la misma tela beige; almohadones y pie de cama en panne verde oliva.',
        '<b>Mobiliario:</b> mesas de luz Calvin en Sándalo, rack TV bajo en Safari y Sándalo a la altura del escritorio, y el mismo escritorio (a medida o Ravello).',
        '<b>Iluminación:</b> apliques de pared en dorado envejecido a cada lado de la cama.',
        '<b>Cuadros:</b> uno delicado sobre la cama y el resto con el mismo marco fino en Sándalo; en el living, sin cuadros para no cargar el papel.',
        '<b>Cortinas:</b> las mismas de la opción completa: blackout en blanco roto, voile y persiana.'
      ] }
  ],

  paleta: [
    { n: 60, t: 'Base', p: 'Paredes y cielo raso en tonos cálidos y claros. Es el fondo de toda la suite.',
      sw: [{ img: 'tx_lienzo_pampa.jpg', n: 'Papel Lienzo Pampa<br>7866/1 (A)' }, { img: 'sw_pared_b.jpg', n: 'Paredes B<br>piedra Cumaru' }, { img: 'sw_tiznado.jpg', n: 'Cielo raso<br>blanco tiznado' }, { img: 'tx_cumaru.jpg', n: 'Papel Cumaru<br>3112 (B)' }] },
    { n: 30, t: 'Maderas y textiles neutros', p: 'Lino Chiaro y Sándalo en los muebles, tapizados Tucson y blackout en blanco roto. Dan calidez sin cargar.',
      sw: [{ img: 'm_sandalo.jpg', n: 'Sándalo<br>(Faplac)' }, { img: 'm_lino_chiaro.jpg', n: 'Lino Chiaro<br>(Faplac)' }, { img: 'tx_t5.jpg', n: 'Tucson<br>Beige' }, { img: 'tx_t4.jpg', n: 'Tucson<br>Sand' }, { img: 'sw_blackout.jpg', n: 'Blackout<br>blanco roto' }] },
    { n: 10, t: 'Acentos', p: 'El verde, el lima y el dorado aparecen en pocos lugares: respaldo, cubrecama, almohadones y metales.',
      sw: [{ img: 'tx_t3.jpg', n: 'Panne<br>verde inglés' }, { img: 'tx_t2.jpg', n: 'Panne lima<br>almohadones' }, { img: 'tx_t0.jpg', n: 'Cubrecama<br>jacquard' }, { img: 'sw_dorado.jpg', n: 'Dorado<br>mate' }, { img: 'sw_cobre.jpg', n: 'Cobre<br>(colgantes)' }] }
  ],

  conjunto: {
    cols: ['Dormitorio', 'Escritorio y rack', 'Living', 'Vanity'],
    rows: [
      { o: 'Completa', imgs: ['A_dorm.jpg', 'A_esc.jpg', 'A_liv.jpg', 'A_vanity.jpg'] },
      { o: 'Simple', imgs: ['B_dorm.jpg', 'B_esc.jpg', 'B_liv.jpg', 'B_vanity.jpg'] }
    ]
  },

  zonas: [
    { zona: 'Dormitorio', img: 'A_dorm.jpg', ar: R, alt: AB('A_dorm.jpg', 'B_dorm.jpg'), zt: 'Qué cambia', st: 'Dormitorio',
      items: ['<b>Completa:</b> paredes empapeladas en Muresco Room Lienzo Pampa 7866/1, respaldo alto en panne verde inglés con varillado Sándalo, gargantas LED cálidas, mesas de luz Calvin y pie de cama y almohadones en panne lima.', '<b>Simple:</b> papel Muresco Cumaru 3112 en la cabecera, paredes en piedra clara, respaldo y sommier en tela beige, apliques dorados (Devotion), mesas de luz Calvin en Sándalo, pie de cama y almohadones verde oliva y un cuadro delicado con marco Sándalo.', 'En las dos: blackout textil en blanco roto para dormir a oscuras, voile, cielo raso blanco tiznado y spots de luz cálida.'],
      pins: [
        { img: 'tx_lienzo_pampa.jpg', t: 'Completa · Papel Muresco Colección 137 Room, Lienzo Pampa 7866/1, en todas las paredes de la suite (rollo 0,52 × 10 m)' },
        { img: 'c_respaldo_a.jpg', t: 'Completa · Respaldo alto tapizado en panne verde inglés, con faldón' },
        { img: 'm_sandalo.jpg', t: 'Completa · Varillado del respaldo en melamina Sándalo (Faplac)' },
        { img: 'c_led.jpg', t: 'Completa · Gargantas LED de luz cálida: pared de la cama, cortinas y pasillo de ingreso' },
        { img: 'tx_cumaru.jpg', t: 'Simple · Papel Muresco Cumaru 3112 en la pared de la cama: geométrico en crema, oliva claro y celeste agua' },
        { img: 'sw_pared_b.jpg', t: 'Simple · Resto de las paredes en piedra clara, uno de los tonos del mismo papel; molduras y cielo raso en blanco tiznado' },
        { img: 'o_orbita.jpg', t: 'Completa · Apliques de pared Órbita L dorado (Luminocity), globo de vidrio opal Ø 0,18, E27 con lámpara cálida', url: 'https://luminocity.com.ar/productos/orbita-l-dorado-7mmlb/' },
        { img: 'c_aplique_a.jpg', t: 'Completa · Uno a cada lado de la cama, sobre el varillado, a 1,15 m' },
        { img: 'c_pie_cama_a.jpg', t: 'Completa · Pie de cama y almohadones en panne lima sobre el cubrecama' },
        { img: 'c_mesa_luz.jpg', t: 'Completa · Mesas de luz Calvin II (C-Home), 0,70 × 0,45 × h 0,70, laqueadas con estructura de metal negro' },
        { img: 'o_calvin.jpg', t: 'Simple · Mesas de luz Calvin II (C-Home) en melamina Sándalo, con estructura de metal negro', url: 'https://www.c-home.com.ar/productos/mesa-de-luz-cattelan-p7w51/' },
        { img: 'c_cuadro_delicado.jpg', t: 'Simple · Cuadro sobre la cama de 0,80 × 0,55: marco fino en Sándalo, passepartout crudo grande y foto chica, para no competir con el papel' },
        { img: 'o_devotion.jpg', t: 'Simple · Apliques de pared Devotion en dorado envejecido, brazo corto y campana de chapa. A 1,15 m, donde termina el respaldo', url: 'https://www.devotion.com.ar/productos/aplique-de-pared-dorado-envejecido-con-multiples-movimientos-verticales-en-2-sectores/' },
        { img: 'c_aplique_b.jpg', t: 'Simple · Un aplique a cada lado de la cama, en el mismo punto de luz que en la opción completa' },
        { img: 'c_pie_cama.jpg', t: 'Simple · Pie de cama y almohadones en panne verde oliva; el pie de cama de 0,50 cae a los costados' },
        { img: 'tx_tela_beige.jpg', t: 'Simple · Respaldo existente y sommier retapizados en tela beige lisa' },
        { img: 'c_respaldo_b.jpg', t: 'Simple · Cama completa: respaldo y sommier beige, ropa de cama verde y mesas de luz Sándalo' },
        { img: 'tx_t0.jpg', t: 'Las dos · Cubrecama jacquard en verde grisáceo' },
        { img: 'c_blackout.jpg', t: 'Las dos · Cortina blackout textil en blanco roto, en riel doble con el voile: de noche no entra luz' }
      ] },

    { zona: 'Escritorio y rack TV', img: 'A_esc.jpg', ar: R, alt: AB('A_esc.jpg', 'B_esc.jpg'), zt: 'Qué cambia', st: 'Escritorio y rack TV',
      items: ['<b>Completa:</b> rack giratorio alto con varillado, que sigue sobre la pared del escritorio.', '<b>Simple:</b> rack bajo en Safari y Sándalo, a la altura del escritorio, con la placa recortada al contorno del TV, y columna de 3 cuadritos con marco Sándalo junto a los colgantes.', 'En las dos: el mismo escritorio (a medida o Ravello), dos colgantes Milan a distinta altura, dos opciones de silla, el set de 6 cuadros de Neuquén en la pared lateral (marco negro en la completa, Sándalo en la simple) y el mapa de Neuquén en relieve detrás del TV.'],
      pins: [
        { img: 'o_milan.jpg', t: 'Las dos · Colgantes Milan (Kolor Iluminación), Ø 0,12 × 0,18, negro con detalles cobre. Dos unidades a distinta altura' },
        { img: 'o_colgante.jpg', t: 'Alternativa · Colgante Rain (Indigo Lumières) en dorado, el de la propuesta anterior', url: 'https://indigolumieres.com/productos/rain/' },
        { img: 'o_687.webp', t: 'Las dos · Silla Simet 687, 0,52 × 0,59 × h 0,765, estructura dorada, tapizado Pana Donn antimancha color arena', url: 'https://simet.com.ar/silla687/' },
        { img: 'o_oslo.webp', t: 'Las dos, opción 2 · Silla Oslo (Antequera), 0,48 × 0,48 × h 0,78, lenga lustrada y asiento tapizado', url: 'https://antequeramuebles.com.ar/productos/silla-oslo/' },
        { img: 'c_escritorio_a.jpg', t: 'Las dos · Escritorio a medida: tapa en melamina Safari (Faplac, verde oliva) y pata cilindro en Sándalo' },
        { img: 'c_varillado_esc.jpg', t: 'Completa · Varillado Sándalo sobre la pared del escritorio, desde la tapa hacia arriba: continúa el del rack' },
        { img: 'c_cuadros.jpg', t: 'Completa · Set de 6 cuadros de Neuquén en blanco y negro en la pared lateral, marco negro fino' },
        { img: 'c_cuadros_b.jpg', t: 'Simple · El mismo set de 6 cuadros en la pared lateral, con marco fino en Sándalo y passepartout crudo' },
        { img: 'c_cuadros_esc.jpg', t: 'Simple · Columna de 3 cuadritos de 0,22 × 0,26 en blanco y negro, marco fino en Sándalo (Lago, Bardas y Villa La Angostura), centrada a la altura de los colgantes para equilibrar la pared' },
        { img: 'o_ravello.jpg', t: 'Las dos, opción estandarizada · Escritorio Ravello (Dellacasa), 1,40 × 0,50 × h 0,75. Viene en petiribí: consultar a Dellacasa un lustre más claro, tipo Sándalo, como en el modelado', url: 'https://dellacasa.com.ar/producto/office/escritorios/escritorio-ravello/' },
        { img: 'c_mapa_neuquen.jpg', t: 'Las dos · Mapa de la provincia de Neuquén en relieve detrás del TV: capas de MDF de 3 mm laqueado crudo, caladas a láser, con los ríos Limay y Neuquén, los lagos y los volcanes grabados' },
        { img: 'c_rack_a.jpg', t: 'Completa · Rack TV giratorio con varillado, marco sobre la viga y laterales en melamina lisa Sándalo; placa detrás del TV en Safari (Faplac)' },
        { img: 'c_rack_b.jpg', t: 'Simple · Rack bajo en melamina Safari con tapa Sándalo (Faplac): a la altura del escritorio, estante a cada lado con división central (por ahí sube el caño del giro) y placa recortada al contorno del TV' }
      ],
      alts: [
      ] },

    { zona: 'Living', img: 'A_liv.jpg', ar: R, alt: AB('A_liv.jpg', 'B_liv.jpg'), zt: 'Qué cambia', st: 'Living',
      items: ['<b>Completa:</b> sofá nuevo con almohadones verdes y lima, y dos sillones Blau, uno a cada lado de la mesa ratona, con paso cómodo por detrás.', '<b>Simple:</b> pared de los sillones empapelada con el Cumaru 3112 hasta el ingreso, sin cuadros para no cargarla, y sillones existentes retapizados en la tela beige de la cama.', 'En las dos: mesas ratonas Antequera (Nina, con las Italian como alternativa), voile con textura de gasa y persiana exterior para oscurecer.'],
      pins: [
        { img: 'o_bold.webp', t: 'Completa · Sofá Bold (Antequera), 1,90 × 0,70 × h 0,82, en Tucson Beige', url: 'https://antequeramuebles.com.ar/productos/sofa-bolt-1o9vi/' },
        { img: 'o_sofa.jpg', t: 'Completa, opción 2 · Sofá Curvey existente, retapizado en Tucson Beige', url: 'https://antequeramuebles.com.ar/productos/2026-sofa-curvey-eplry/' },
        { img: 'o_blau.webp', t: 'Completa · Sillones Blau (Antequera), 0,64 × 0,68 × h 0,85, madera Sándalo y Tucson Sand. Dejan 0,83 m de paso por detrás', url: 'https://antequeramuebles.com.ar/productos/sillon-de-living-blau-7b5ae/' },
        { img: 'o_napoli.jpg', t: 'Completa, opción 2 · Sillones Napoli (Dellacasa), 0,94 × 0,88 × h 0,73, en Tucson Sand. Más envolventes, pero el paso de atrás queda en 0,72 m', url: 'https://dellacasa.com.ar/producto/living/sillones-de-1-cuerpo/sillon-napoli/' },
        { img: 'c_papel_living_b.jpg', t: 'Simple · Pared de los sillones empapelada con Muresco Cumaru 3112, el mismo papel de la cama, desde el living hasta el ingreso. Sin cuadros: el papel ya tiene dibujo' },
        { img: 'c_sillones_b.jpg', t: 'Simple · Sillones existentes de 2 y 1 cuerpo, retapizados en la tela beige de la cama, almohadones en panne verde y lima' },
        { img: 'o_nina.webp', t: 'Las dos · Mesas ratonas Nina (Antequera), 1,05 × 0,90 en verde Safari y 0,59 × 0,65 en dorado', url: 'https://antequeramuebles.com.ar/productos/mesa-centro-nina-15i0t/' },
        { img: 'o_italian.webp', t: 'Las dos, opción 2 · Mesas Italian (Antequera) en dorado: Ø 0,50 × h 0,50 y Ø 0,40 × h 0,65', url: 'https://antequeramuebles.com.ar/productos/2026-mesa-italian-zf1m6/' },
        { img: 'c_almohadones.jpg', t: 'Completa · Almohadones en panne verde inglés y lima en el sofá, y uno lima en cada sillón' },
        { img: 'c_cuadro_traful.jpg', t: 'Completa · Cuadro horizontal sobre el sofá: Lago Traful en blanco y negro con passepartout blanco y marco negro fino, una imagen de agua que transmite calma' },
        { img: 'c_cortina_gasa.jpg', t: 'Las dos · Voile Trevira CS con textura de gasa de lino, en dos paños que abren desde el centro: liviano, lavable e ignífugo (apto hotel). Deja ver el balcón' },
        { img: 'c_persiana.jpg', t: 'Las dos · Persiana exterior de aluminio en ventana y balcón, para oscurecer del todo (a confirmar con el consorcio)' }
      ],
      alts: [
        { zona: 'Living', h: 'Otra vista', s: 'Living hacia el balcón', img: 'A_liv2.jpg', ar: R, alt: AB('A_liv2.jpg', 'B_liv2.jpg'), zt: 'Vista', st: 'Hacia el balcón',
          items: ['La lámpara de pie y la luz natural del balcón iluminan el sector de estar.', 'Mesas ratonas en el centro, con paso libre hacia el balcón.'] }
      ] },

    { zona: 'Vanity, antebaño y coffee', img: 'A_vanity.jpg', ar: R, alt: AB('A_vanity.jpg', 'B_vanity.jpg'), zt: 'Qué cambia', st: 'Vanity y antebaño',
      items: ['En las dos: vinilo con marco dorado finito en los espejos del vanity y del antebaño.', 'Banqueta a medida de 0,70 o puff Iron (Dellacasa), los dos entran en el nicho del vanity (0,85).', 'Coffee station en melamina Lino Chiaro (Faplac).'],
      pins: [
        { img: 'c_vanity_safari.jpg', t: 'Completa · Mesada del vanity en melamina Safari (Faplac), el mismo verde oliva de la tapa del escritorio' },
        { img: 'o_vinilo.jpg', t: 'Las dos · Vinilo marco dorado de 12 mm sobre los espejos del vanity y del antebaño' },
        { img: 'c_banqueta.jpg', t: 'Las dos · Banqueta a medida de 0,70 de ancho, tapizada (Tucson Sand en A, Tucson Beige en B). Entra en el nicho del vanity, que mide 0,85' },
        { img: 'o_puff_iron.jpg', t: 'Las dos, opción estandarizada · Puff Iron (Dellacasa), Ø 0,45 × h 0,44, patas de hierro negro', url: 'https://dellacasa.com.ar/producto/living/puff/puff-iron/' },
        { img: 'c_apliques.jpg', t: 'Las dos · Apliques verticales tubo opal con base dorada, Ø 0,06 × 0,21, luz cálida' },
        { img: 'c_coffee.jpg', t: 'Las dos · Coffee station completa en melamina Lino Chiaro (Faplac), con spot de luz cálida' }
      ],
      alts: [
        { zona: 'Vanity, antebaño y coffee', h: 'Otra vista', s: 'Antebaño', img: 'A_antebano.jpg', ar: R, alt: AB('A_antebano.jpg', 'B_antebano.jpg'), zt: 'Vista', st: 'Antebaño',
          items: ['Espejo con tira LED cálida y vinilo con marco dorado finito.', 'En la opción simple, las paredes del antebaño van pintadas como el resto de la suite.'] },
        { zona: 'Vanity, antebaño y coffee', h: 'Otra vista', s: 'Coffee station', img: 'A_coffee.jpg', ar: R, alt: AB('A_coffee.jpg', 'B_coffee.jpg'), zt: 'Vista', st: 'Coffee station',
          items: ['Nicho de ingreso completo en melamina Lino Chiaro (Faplac).', 'Cafetera y microondas en los estantes, frigobar debajo.'] }
      ] }
  ],

  // variantes dentro de cada opción (botones sobre la imagen)
  variantes: {
    'Escritorio y rack TV': {
      A: { t: 'Ver', a: 'Silla 687', as: 'a medida', opts: [{ img: 'A_esc_oslo.jpg', n: 'Silla Oslo', s: 'variante' }, { img: 'A_esc_ravello.jpg', n: 'Ravello', s: 'escritorio' }] },
      B: { t: 'Ver', a: 'Silla 687', as: 'a medida', opts: [{ img: 'B_esc_oslo.jpg', n: 'Silla Oslo', s: 'variante' }, { img: 'B_esc_ravello.jpg', n: 'Ravello', s: 'escritorio' }] } },
    'Living': {
      A: { t: 'Ver', a: 'Bold + Blau', as: 'mesas Nina', opts: [{ img: 'A_liv_curvey.jpg', n: 'Sofá Curvey', s: 'variante' }, { img: 'A_liv_napoli.jpg', n: 'Sillones Napoli', s: 'variante' }] } },
    'Vanity, antebaño y coffee': {
      A: { t: 'Ver', a: 'A medida', as: 'banqueta', opts: [{ img: 'A_vanity_iron.jpg', n: 'Puff Iron', s: 'Dellacasa' }] },
      B: { t: 'Ver', a: 'A medida', as: 'banqueta', opts: [{ img: 'B_vanity_iron.jpg', n: 'Puff Iron', s: 'Dellacasa' }] } }
  },

  plantas: { zona: 'Plantas', h: 'Plantas de interiorismo', s: 'Completa y simple, antes de recorrer los modelados', img: 'A_planta.jpg', ar: 1.415, alt: AB('A_planta.jpg', 'B_planta.jpg'), noside: true,
    items: ['Plantas en AutoCAD, con cotas generales en metros. Cada mueble estandarizado está dibujado con las medidas reales de la marca.', '<b>Paleta 60 · 30 · 10:</b> 60 % base clara (paredes y cielo raso), 30 % maderas y textiles neutros (Sándalo, Lino Chiaro, Tucson), 10 % acentos (verde, lima, dorado y negro).', 'La misma regla vale para todas las variantes de cada opción.'] },

  pasos: [
    ['Elegir opción<br>y alternativas', 'Definimos simple o completa, y en cada zona la alternativa de sofá, sillones, mesas, silla, escritorio y banqueta.'],
    ['Renders<br>fotorrealistas', 'Con la elección hecha, emitimos los renders de las vistas principales.'],
    ['Presupuestos<br>y compras', 'Pedimos precios de lo estandarizado y de lo que se hace a medida, incluido el vinilo de los espejos.'],
    ['Ejecución<br>en obra', 'Coordinamos los gremios y supervisamos cada etapa hasta entregar la suite terminada.']
  ]
};
