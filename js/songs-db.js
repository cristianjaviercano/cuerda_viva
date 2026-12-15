// ============================================================================
// js/songs-db.js
// Repertorio Maestro de Progresiones y Canciones:
// 1. Alabanzas y Adoración Católica (Canciones Estrella + Catálogo Cancionero Digital)
// 2. Vallenatos Clásicos y Románticos Colombianos
// 3. Cumbias y Porros del Folclor Colombiano
// ============================================================================

export const MASTER_SONGS = [
  // ==========================================================================
  // ALABANZAS Y ADORACIÓN CATÓLICA (DESTACADAS CON TEORÍA Y TAB VINCULADA)
  // ==========================================================================
  {
    id: 'ms_dios_esta_aqui',
    title: 'Dios Está Aquí',
    author: 'Alabanza Católica Tradicional (Cancionero Digital)',
    category: 'catolica',
    liturgicalType: 'Adoración',
    key: 'D',
    rhythmId: 'balada_pop',
    bpm: 74,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_dios_esta_aqui',
    youtubeQuery: 'dios esta aqui guitarra tutorial acordes rasgueo',
    theoryNote: 'Progresión tipo Canon con Dominante Secundario: observa cómo después de Bm aparece D7 (V7/IV) para empujar con mucha emoción hacia Sol Mayor (IV).',
    progressionLoop: ['D', 'A', 'Bm', 'D7', 'G', 'A', 'D', 'A7'],
    content: `CORO
[D]Dios está a[A]quí, [Bm] [D7]
tan [G]cierto como el [A]aire que res[D]piro, [D7]
tan [G]cierto como [A]la mañana [D]se le[Bm]vanta,
tan [G]cierto como [A]que este canto lo [D]puedes o[A]ír.

ESTROFA 1
Lo [D]puedes sen[A]tir movién[Bm]dose entre los que [D7]aman,
lo [G]puedes o[A]ír can[D]tando con no[D7]sotros a[G]quí.
Lo [G]puedes lle[A]var cuando por [F#m]esa puerta [Bm]salgas,
lo [Em]puedes guar[A]dar muy [D]dentro de tu [A7]corazón.

ESTROFA 2
No lo [D]sientes en el [A]aire que res[Bm]piras, [D7]
no lo [G]sientes en el [A]canto de un go[D]rrión, [D7]
si lo [G]sientes a tu [A]lado, a tu [F#m]lado está el Se[Bm]ñor,
si lo [Em]sientes, [A]canta esta can[D]ción.`
  },

  {
    id: 'ms_5_panes',
    title: 'Cinco Panes y Dos Peces',
    author: 'Cancionero Digital — Canciones Nuevas',
    category: 'catolica',
    liturgicalType: 'Ofertorio',
    key: 'G',
    rhythmId: 'pop_folk',
    bpm: 84,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'cinco panes y dos peces yo soy un mendigo guitarra tutorial',
    theoryNote: 'En el coro aparece B7 (Si séptima): es el Dominante Secundario V7/VI que prepara con fuerza emotiva la caída a Mi menor ("Dale de comer a mis hermanos").',
    progressionLoop: ['G', 'D', 'Em', 'C', 'G', 'B7', 'Em', 'D'],
    content: `ESTROFA 1
[G]Yo soy un mendigo de tu [D]gracia, [Em]
soy sólo un ladrón de tu a[C]mor.
[G]Perderte sería mi des[D]gracia, [Em]
no te vayas nunca mi Se[C]ñor. [D]

CORO
Se[C]ñor, tengo [D]cinco panes y dos [G]peces,
[C]y veo tanta [D]hambre a mi alrede[G]dor.
[C]Lo pongo en tus [D]manos,
[G]dale de co[B7]mer a mis her[Em]manos,
a[C]quí está tu [D]siervo, mi Se[G]ñor.

ESTROFA 2
[G]Y cuando te pierdo, pierdo la [D]calma, [Em]
soy un débil que se protege en [C]Dios.
[G]En tu amor se limpia toda mi [D]alma, [Em]
soy un ambicioso, lléname de [C]Vos. [D]`
  },

  {
    id: 'ms_100_ovejas',
    title: 'Eran Cien Ovejas',
    author: 'Cancionero Digital — Canciones Nuevas',
    category: 'catolica',
    liturgicalType: 'Comunión',
    key: 'D',
    rhythmId: 'vals',
    bpm: 98,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'eran cien ovejas guitarra tutorial acordes vals',
    theoryNote: 'Clásico Vals en 3/4 (Bajo en 1, rasgueos en 2 y 3). El paso G → Gm (IV Mayor → IV menor) se llama "Intercambio Modal" y pinta la tristeza del pastor buscando su oveja.',
    progressionLoop: ['D', 'A7', 'D', 'D7', 'G', 'Gm', 'D', 'A7'],
    content: `ESTROFA 1
[D]Eran cien ovejas que había en el re[A7]baño,
eran cien ovejas que un pastor cui[D]dó,
pero una [D7]tarde, al contarlas [G]todas, [Gm]
le faltaba [D]una, [Bm]le faltaba [Em]una y [A7]triste llo[D]ró.

CORO
Las noventa y [A7]nueve dejó en el a[D]prisco
y por las mon[A7]tañas a buscarla [D]fue;
la encontró gi[D7]miendo, temblando de [G]frío, [Gm]
la tomó en sus [D]brazos, [Bm]ungió sus he[Em]ridas
y al [A7]redil vol[D]vió.

ESTROFA 2
[D]Yo era esa oveja que andaba per[A7]dida,
lejos de mi Cristo, lejos de Je[D]sús,
pero un día el [D7]Maestro me tendió su [G]mano, [Gm]
me tomó en sus [D]brazos, [Bm]ungió mis he[Em]ridas y al [A7]redil vol[D]ví.`
  },

  {
    id: 'ms_alma_misionera',
    title: 'Alma Misionera',
    author: 'Cancionero Digital #9',
    category: 'catolica',
    liturgicalType: 'Misiones',
    key: 'G',
    rhythmId: 'pop_folk',
    bpm: 88,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_alma_misionera',
    youtubeQuery: 'alma misionera guitarra tutorial acordes',
    theoryNote: 'Usa la progresión de oro I → V → VIm → IV (G → D → Em → C), ¡100% libre de cejillas! Con esta misma progresión puedes tocar decenas de alabanzas.',
    progressionLoop: ['G', 'D', 'Em', 'C', 'G', 'D', 'G', 'D7'],
    content: `ESTROFA 1
Se[G]ñor, [D]toma mi vida [Em]nueva
[C]antes de que la es[G]pera
des[C]gaste años en [D]mí.
Es[G]toy dispuesto a [D]lo que quieras,
[Em]no importa lo que [C]sea,
Tú [G]llámame a [D]ser[G]vir. [D7]

CORO
Lléva[G]me donde los [D]hombres
nece[Em]siten tus pa[C]labras,
nece[G]siten mis [C]ganas de vi[D]vir.
Donde [G]falte la espe[D]ranza,
donde [Em]todo sea [C]triste
simple[G]mente por no sa[D]ber de [G]Ti.

ESTROFA 2
Te [G]doy mi cora[D]zón sincero
[Em]para gritar sin [C]miedo
lo her[G]moso que es tu a[D]mor.
Se[G]ñor, tengo [D]alma misionera,
[Em]condúceme a la [C]tierra
que [G]tenga [D]sed de [G]Vos.`
  },

  {
    id: 'ms_pescador_hombres',
    title: 'Pescador de Hombres',
    author: 'Cesáreo Gabaráin (Cancionero Digital rc_27)',
    category: 'catolica',
    liturgicalType: 'Comunión',
    key: 'C',
    rhythmId: 'seis_ocho',
    bpm: 58,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_pescador_hombres',
    youtubeQuery: 'pescador de hombres guitarra acordes 6/8 tutorial',
    theoryNote: 'En compás de 6/8 ondulante como las olas del mar. Fíjate en C7 preparando la entrada del coro en Fa Mayor ("Señor, me has mirado a los ojos").',
    progressionLoop: ['C', 'G', 'Am', 'C7', 'F', 'Dm', 'G', 'G7'],
    content: `ESTROFA 1
[C]Tú [G]has venido a la o[Am]rilla, [C7]
no has bus[F]cado ni a [Dm]sabios ni a [G]ricos, [G7]
tan sólo [C]quieres [G]que yo te [Am]siga. [C7]

CORO
Se[F]ñor, [G]me has mirado a los [C]ojos, [Am]
sonri[Dm]endo [G]has dicho mi [C]nombre, [C7]
en la a[F]rena [G]he dejado mi [C]barca, [Am]
junto a [Dm]Ti [G7]buscaré otro [C]mar.

ESTROFA 2
[C]Tú [G]sabes bien lo que [Am]tengo, [C7]
en mi [F]barca no hay [Dm]oro ni es[G]pada, [G7]
tan sólo [C]redes [G]y mi tra[Am]bajo. [C7]`
  },

  {
    id: 'ms_junto_a_ti_maria',
    title: 'Junto a Ti, María',
    author: 'Kairoi (Cancionero Digital #5)',
    category: 'catolica',
    liturgicalType: 'María',
    key: 'D',
    rhythmId: 'arp_44_pima',
    bpm: 72,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_junto_a_ti_maria',
    youtubeQuery: 'junto a ti maria guitarra arpegio acordes',
    theoryNote: 'Progresión del Canon de Pachelbel en Re Mayor: D (I) → A (V) → Bm (VIm) → F#m (IIIm) → G (IV) → D (I) → E/Em → A (V). ¡Ideal para practicar cejillas Bm y F#m!',
    progressionLoop: ['D', 'A', 'Bm', 'F#m', 'G', 'D', 'Em', 'A'],
    content: `ESTROFA 1
Junto a [D]ti, Ma[A]ría, como un [Bm]niño quiero es[F#m]tar,
tóma[G]me en tus [D]brazos, guía[Em]me en mi cami[A]nar.
Quiero [D]que me e[A]duques, que me en[Bm]señes a re[F#m]zar,
hazme [G]transpa[D]rente, lléna[A]me de [D]paz.

CORO
[D]Ma[A]dre, [Bm]Ma[F#m]dre, [G]Ma[D]dre, [Em]Ma[A]dre,
[D]Ma[A]dre, [Bm]Ma[F#m]dre, [G]Ma[D]dre, [A]Ma[D]dre.

ESTROFA 2
Gracias, [D]Madre [A]mía, por lle[Bm]varnos a Je[F#m]sús,
haznos [G]más hu[D]mildes, tan sen[Em]cillos como [A]tú.
Gracias, [D]Madre [A]mía, por a[Bm]brir tu cora[F#m]zón,
porque [G]nos con[D]gregas y nos [A]das tu a[D]mor.`
  },

  {
    id: 'ms_nadie_te_ama',
    title: 'Nadie Te Ama Como Yo',
    author: 'Martín Valverde',
    category: 'catolica',
    liturgicalType: 'Adoración',
    key: 'C',
    rhythmId: 'balada_bajo',
    bpm: 68,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_nadie_te_ama',
    youtubeQuery: 'nadie te ama como yo guitarra tutorial martin valverde',
    theoryNote: 'Usa el acorde G/B (Sol con bajo en Si) entre Do y La menor para crear una escalera melódica perfecta en los bajos: Do → Si → La.',
    progressionLoop: ['C', 'G/B', 'Am', 'F', 'Dm', 'G7'],
    content: `ESTROFA 1
[C]Cuánto he espe[G/B]rado este mo[Am]mento,
[F]cuánto he espe[Dm]rado que estu[G7]vieras así.
[C]Cuánto he espe[G/B]rado que me ha[Am]blaras,
[F]cuánto he espe[Dm]rado que vi[G7]nieras a mí.

[C]Yo sé bien lo [G/B]que has vi[Am]vido,
[F]yo sé bien por [Dm]qué has llo[G7]rado;
[C]yo sé bien lo [G/B]que has su[Am]frido,
[F]pues de tu [Dm]lado no me [G7]he ido.

CORO
Pues [C]nadie te [G/B]ama como [Am]yo,
pues [F]nadie te [Dm]ama como [G7]yo;
mira la [C]cruz, esa es mi [G/B]más grande [Am]prueba,
nadie te [F]ama [G7]como [C]yo.

Pues [C]nadie te [G/B]ama como [Am]yo,
pues [F]nadie te [Dm]ama como [G7]yo;
mira la [C]cruz, fue por [G/B]ti, porque te [Am]amo,
nadie te [F]ama [G7]como [C]yo.`
  },

  {
    id: 'ms_milagro_amor',
    title: 'Milagro de Amor (Jesús, aquí presente)',
    author: 'María Constanza Fernández (Adoración Colombiana)',
    category: 'catolica',
    liturgicalType: 'Adoración Eucarística',
    key: 'G',
    rhythmId: 'balada_pop',
    bpm: 68,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'milagro de amor jesus aqui presente guitarra tutorial',
    theoryNote: 'Himno colombiano de Adoración Eucarística compuesto en Bogotá. Descansa sobre I - V - VIm - IIIm - IV - V (G - D - Em - Bm - C - D).',
    progressionLoop: ['G', 'D', 'Em', 'Bm', 'C', 'Am', 'D7'],
    content: `ESTROFA 1
Je[G]sús, a[D]quí pre[Em]sente en [Bm]forma re[C]al,
te [Am]pido un poco [F]más de fe y de hu[D7]mildad.
Qui[G]siera po[D]der ser [Em]digno de com[Bm]partir
con[C]tigo el mi[Am]lagro más [F]grande de a[D7]mor.

CORO
Mi[G]lagro de a[D]mor tan infi[Em]nito
en que [Bm]Tú, mi [C]Dios, te has [Am]hecho
tan pe[G]queño y tan hu[D7]milde para entrar en mí.
Mi[G]lagro de a[D]mor tan infi[Em]nito
en que [Bm]Tú, mi [C]Dios, te ol[Am]vidas
de tu [C]gloria y de tu [D7]majestad por [G]mí.`
  },

  {
    id: 'ms_tan_cerca_de_mi',
    title: 'Tan Cerca de Mí',
    author: 'Cesáreo Gabaráin',
    category: 'catolica',
    liturgicalType: 'Adoración',
    key: 'C',
    rhythmId: 'balada_pop',
    bpm: 74,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_tan_cerca_de_mi',
    youtubeQuery: 'tan cerca de mi guitarra tutorial acordes',
    theoryNote: 'Observa el paso C7 → F → D7 → G: encadena dos Dominantes Secundarios consecutivos (V7/IV y V7/V) creando un ascenso luminoso en el coro.',
    progressionLoop: ['C', 'G', 'Am', 'C7', 'F', 'D7', 'G', 'G7'],
    content: `CORO
[C]Tan cerca de [G]mí, [Am]tan cerca de [C7]mí,
[F]que hasta lo [D7]puedo to[G]car, [G7]
Je[C]sús es[G7]tá a[C]quí.

ESTROFA 1
[C]Le hablaré sin [G]miedo al o[C]ído, [C7]
[F]le contaré las [G]cosas que hay en [C]mí, [Am]
y [Dm]que sólo a [G]Él le intere[C]sarán, [Am]
Él [D7]es más que un mito para [G]mí. [G7]

ESTROFA 2
[C]No busques a [G]Cristo en lo [C]alto, [C7]
[F]ni lo busques [G]en la oscuri[C]dad, [Am]
muy [Dm]dentro de [G]ti, en tu cora[C]zón, [Am]
[D7]puedes adorar a tu Se[G]ñor. [G7]`
  },

  {
    id: 'ms_a_edificar',
    title: 'A Edificar la Iglesia',
    author: 'Corito Alegre (Cancionero Digital — Canciones Nuevas)',
    category: 'catolica',
    liturgicalType: 'Alabanza',
    key: 'E',
    rhythmId: 'marcha',
    bpm: 114,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'a edificar la iglesia guitarra tutorial ritmo alegre',
    theoryNote: '¡Excelente para entrenar la progresión I - IIm - V7 - I en Mi Mayor (E - F#m - B7 - E) con ritmo festivo de marcha/corito!',
    progressionLoop: ['E', 'F#m', 'B7', 'E'],
    content: `CORO
[E]A edificar la iglesia,
a edificar la iglesia,
a edificar la i[F#m]glesia del Se[B7]ñor.

Her[F#m]mano, ven a[B7]yúdame,
her[F#m]mana, ven a[B7]yúdame,
a e[F#m]dificar la I[B7]glesia del Se[E]ñor.

ESTROFA 1
[E]Yo soy la Iglesia, tú eres la Iglesia,
somos la I[F#m]glesia del Se[B7]ñor.
Her[F#m]mano, ven a[B7]yúdame,
her[F#m]mana, ven a[B7]yúdame,
a e[F#m]dificar la I[B7]glesia del Se[E]ñor.`
  },

  {
    id: 'ms_dios_trino',
    title: 'Dios Trino de Amor (En Nombre del Padre)',
    author: 'Cancionero Digital — Canciones Nuevas',
    category: 'catolica',
    liturgicalType: 'Entrada',
    key: 'A',
    rhythmId: 'balada_pop',
    bpm: 80,
    difficulty: 2,
    featured: true,
    youtubeQuery: 'en nombre del padre dios trino guitarra acordes',
    theoryNote: 'Recorre todo el Círculo Armónico Diatónico de La Mayor por cuartas: D (IV) → E7 (V7) → C#m (IIIm) → F#m (VIm) → Bm (IIm) → E7 (V7) → A (I).',
    progressionLoop: ['A', 'A7', 'D', 'E7', 'C#m', 'F#m', 'Bm', 'E7'],
    content: `ESTRIBILLO
[A]En nombre del Padre, [A7]
en nombre del [D]Hijo,
en nombre del [A]Santo Es[E7]píritu,
estamos a[A]quí. [A7]

ESTROFA 1
Para ala[D]bar y agrade[E7]cer,
bende[C#m]cir y ado[F#m]rar,
estamos a[Bm]quí, [E7]a Tu disposi[A]ción. [A7]
Para ala[D]bar y agrade[E7]cer,
bende[C#m]cir y ado[F#m]rar,
estamos a[Bm]quí, Se[E7]ñor, Dios [D]Trino de a[A]mor.`
  },

  {
    id: 'ms_el_alfarero',
    title: 'El Alfarero (Gracias Quiero Darte)',
    author: 'Alabanza Católica Popular',
    category: 'catolica',
    liturgicalType: 'Alabanza',
    key: 'G',
    rhythmId: 'cumbia',
    bpm: 96,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'yo quiero ser senor amado como el barro el alfarero guitarra cumbia',
    theoryNote: 'Muy interpretada en parroquias colombianas a ritmo de Cumbia o Paseo alegre usando únicamente G, D7 y C (I - V7 - IV).',
    progressionLoop: ['G', 'D7', 'C', 'G', 'G7', 'C', 'D7', 'G'],
    content: `ESTROFA 1
[G]Gracias quiero darte por a[D7]marme,
[C]gracias quiero [D7]darte yo a [G]Ti, Se[D7]ñor.
[G]Hoy soy feliz [G7]porque te cono[C]cí,
[G]gracias por a[D7]marme a mí tam[G]bién.

CORO
Yo quiero [G]ser, Señor a[D7]mado,
como el [C]barro en manos [D7]del alfa[G]rero:
toma mi [G7]vida, hazla de [C]nuevo, [Cm]
yo quiero [G]ser un [D7]vaso [G]nuevo.`
  },

  // ==========================================================================
  // VALLENATOS COLOMBIANOS CLÁSICOS Y ROMÁNTICOS
  // ==========================================================================
  {
    id: 'val_caminos_vida',
    title: 'Los Caminos de la Vida',
    author: 'Omar Geles / Los Diablitos',
    category: 'vallenato',
    liturgicalType: 'Paseo Vallenato',
    key: 'Am',
    rhythmId: 'paseo_vallenato',
    bpm: 88,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_caminos_vida',
    youtubeQuery: 'los caminos de la vida guitarra acordes rasgueo tutorial',
    theoryNote: '¡La progresión "Círculo de Quintas" más célebre del Vallenato!: Am → Dm → G → C → F → Dm → E7 → Am. Cada acorde cae una cuarta justa arriba del anterior.',
    progressionLoop: ['Am', 'Dm', 'G', 'C', 'F', 'Dm', 'E7', 'Am'],
    content: `INTRO PUNTEO
[Am] [Dm] [G] [C] [F] [Dm] [E7] [Am]

ESTROFA 1
Los ca[Am]minos de la vida
no son como yo pen[Dm]saba,
no son como imagi[G]naba,
no son como yo cre[C]ía.
Los ca[Am]minos de la vida
son muy difícil an[Dm]darlos,
difícil de cami[E7]narlos
y no encuentro la sa[Am]lida. [A7]

PRE-CORO
Yo pen[Dm]saba que la vida era dis[G]tinta,
cuando es[C]taba pequeñito yo cre[F]ía
que las [Dm]cosas eran fácil como a[E7]yer:
que mi [Am]viejita buena se esme[A7]raba
por [Dm]darme todo lo que necesita[E7]ba
y hoy me [Am]doy de cuenta que tan to no es a[E7]sí.

CORO
Porque a mi ma[Am]dre la veo can[Dm]sada
de traba[G]jar por mi hermano y por [C]mí,
y ahora con [F]ganas quisiera ayu[Dm]darla
y por e[E7]lla la pelea hasta el [Am]fin.`
  },

  {
    id: 'val_ausencia_sentimental',
    title: 'Ausencia Sentimental',
    author: 'Rafael Manjarrés / Silvio Brito',
    category: 'vallenato',
    liturgicalType: 'Paseo Vallenato',
    key: 'G',
    rhythmId: 'paseo_vallenato',
    bpm: 84,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_ausencia_sentimental',
    youtubeQuery: 'ausencia sentimental guitarra acordes tutorial vallenato',
    theoryNote: 'Himno oficial del Festival de la Leyenda Vallenata. Usa la riqueza armónica clásica de Valledupar: G → B7 → Em → G7 → C → D7 → G (encadenando V7/VI y V7/IV).',
    progressionLoop: ['G', 'B7', 'Em', 'G7', 'C', 'Am', 'D7', 'G'],
    content: `ESTROFA 1
Ya co[G]mienza el Festi[B7]val,
vinieron a invi[Em]tarme,
ya se [G7]van los provin[C]cianos
que estu[D7]dian con[G]migo.
Ayer [B7]tarde que vol[Em]vieron
preferí ne[Bm]garme,
pa' no [C]tener que contarte a [Am]ti los mo[D7]tivos.

PRE-CORO
Yo que [C]tanto lo espe[D7]raba
y ahora que lle[G]gó me ha dado [Em]miedo,
al sa[Am]ber que no ten[D7]dré valor
cuando me [G]entere que tie[G7]nes dueño.

CORO
[C]Ay, qué tris[D7]teza me [G]da,
sentir que [B7]pasa el ca[Em]rro,
y en la ma[Am]drugada el pregón:
"¡Via[D7]jeros para el [G]Valle!". [G7]
[C]Ay, mi pa[D7]rlanda donde es[G]tá,
donde es[E7]tá mi acorde[Am]ón,
mi caja y [D7]mi guacha[G]raca.`
  },

  {
    id: 'val_sin_medir_distancias',
    title: 'Sin Medir Distancias',
    author: 'Gustavo Gutiérrez / Diomedes Díaz',
    category: 'vallenato',
    liturgicalType: 'Paseo Vallenato',
    key: 'D',
    rhythmId: 'paseo_vallenato',
    bpm: 80,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_sin_medir_distancias',
    youtubeQuery: 'sin medir distancias guitarra acordes tutorial diomedes',
    theoryNote: 'Obra cumbre del vallenato lírico en Re Mayor. Observa el puente D7 → G → A7 → F#m → Bm → Em → A7 → D: pura poesía armónica diatónica.',
    progressionLoop: ['D', 'F#7', 'Bm', 'D7', 'G', 'Em', 'A7', 'D'],
    content: `ESTROFA 1
La he[D]rida que siempre [F#7]llevo en el [Bm]alma
no ci[G]catriza, inevi[Em]table me marca la [A7]pena
que es inmor[G]tal en un cora[A7]zón sin [D]calma. [A7]

[D]Quisiera olvidar el pa[F#7]sado y volver a [Bm]sonreír,
qui[D7]siera tener en mis [G]manos formas de [A7]vivir,
con el encan[G]to que produce el a[A7]mor lim[D]pio. [D7]

CORO
Solo es[G]peraré que vuel[A7]vas a [F#m]mí, [Bm]
bajo el [Em]cielo azul de [A7]mi Valledu[D]par; [D7]
sin me[G]dir distancias [A7]te quie[F#m]ro a [Bm]ti,
porque [Em]tu recuerdo [A7]no se borra[D]rá.`
  },

  {
    id: 'val_gota_fria',
    title: 'La Gota Fría',
    author: 'Emiliano Zuleta Baquero / Carlos Vives',
    category: 'vallenato',
    liturgicalType: 'Paseo / Merengue',
    key: 'Am',
    rhythmId: 'paseo_vallenato',
    bpm: 102,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_gota_fria',
    youtubeQuery: 'la gota fria guitarra acordes rasgueo tutorial',
    theoryNote: '¡Solo 4 acordes abiertos (Am, E7, C, G7)! La alternancia Am ↔ E7 sostiene la piquería tradicional, abriendo al relativo mayor Do (G7 → C) en el coro.',
    progressionLoop: ['Am', 'E7', 'Am', 'G7', 'C', 'E7', 'Am', 'E7'],
    content: `ESTROFA 1
Acordate Mo[Am]ralito de aquel [E7]día
que estuviste en Uru[Am]mita
y no quisiste hacer pa[E7]rada.
Te fuiste de mañani[Am]ta,
sería de la misma [G7]rabia. [C]

CORO
En mis [C]notas soy ex[G7]tenso,
a mí [Dm]nadie me co[Am]rrige;
pa' to[E7]car con Mora[Am]lito
le [E7]llega la gota [Am]fría.

Qué cul[G7]tura, qué cul[C]tura
va a te[E7]ner un indio chu[Am]mila,
que sa[E7]lió de la se[Am]rranía
a ha[E7]cerme pasar ver[Am]güenza.`
  },

  {
    id: 'val_matilde_lina',
    title: 'Matilde Lina',
    author: 'Leandro Díaz',
    category: 'vallenato',
    liturgicalType: 'Paseo Vallenato',
    key: 'G',
    rhythmId: 'paseo_vallenato',
    bpm: 96,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_matilde_lina',
    youtubeQuery: 'matilde lina guitarra tutorial acordes leandro diaz',
    theoryNote: 'Leandro Díaz "veía con los ojos del alma". Usa la cadencia clásica costeña G → E7 → Am → D7 → G: súper noble para cantar y acompañar con bajeo.',
    progressionLoop: ['G', 'E7', 'Am', 'D7', 'G', 'C', 'D7', 'G'],
    content: `ESTROFA 1
Un [G]día meditando a [E7]solas pensaba [Am]yo
en [D7]mis tristezas y en mi do[G]lor,
recor[C]dando el bello pa[G]sado
cuando empe[A7]zaba yo a enamo[D7]rar.

Este [G]bello recuerdo [E7]vive en mi pensa[Am]miento,
y es [D7]el que alivia mi sufri[G]miento
cuando me [C]pongo a conside[D7]rar.

CORO
Que si [G]canta Matilde [E7]camina, [Am]
hasta [D7]el sabio de la sa[G]bana;
el ve[C]nado deja el ca[G]mino,
por o[D7]ír esa voz ga[G]lana.
Es un [C]elegante pa[G]seo,
que le [D7]canto a Matilde [G]Lina.`
  },

  {
    id: 'val_alicia_adorada',
    title: 'Alicia Adorada',
    author: 'Juancho Polo Valencia',
    category: 'vallenato',
    liturgicalType: 'Paseo Vallenato',
    key: 'C',
    rhythmId: 'paseo_vallenato',
    bpm: 86,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_alicia_adorada',
    youtubeQuery: 'alicia adorada guitarra acordes tutorial vallenato',
    theoryNote: 'Toda construida sobre las tres funciones primarias de Do Mayor: Tónica (C / Am), Subdominante (F) y Dominante (G7). ¡Ideal para dominar el bajeo en Do!',
    progressionLoop: ['C', 'F', 'G7', 'C', 'Am', 'Dm', 'G7', 'C'],
    content: `ESTROFA 1
Como [C]Dios en la tierra no tiene a[F]migo,
como [G7]no tiene amigo anda en el [C]aire;
tanto [Am]que le pido y le [Dm]pido,
¡ay, hom[G7]be!, siempre me manda [C]males.

CORO
Pobre mi A[C]licia, Alicia ado[F]rada,
yo te re[G7]cuerdo en todas mis pa[C]rrandas;
pobre mi A[Am]licia, Alicia que[Dm]rida,
yo te lle[G7]varé en toda mi [C]vida.

ESTROFA 2
En [C]Flores de María donde A[F]licia murió,
to[G7]da la mariposa tristi[C]có;
donde [Am]Dios con su poder la [Dm]recordó,
a [G7]Valencia el guayabo le de[C]jó.`
  },

  {
    id: 'val_obsesion',
    title: 'Obsesión',
    author: 'Sergio Amarís / Las Estrellas Vallenatas',
    category: 'vallenato',
    liturgicalType: 'Paseo Romántico',
    key: 'D',
    rhythmId: 'paseo_vallenato',
    bpm: 86,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'obsesion estrellas vallenatas guitarra tutorial acordes',
    theoryNote: 'Paseo romántico inolvidable en Re Mayor: alterna D → Bm → G → A7, súper fluido para practicar cambios con cejilla Bm (o Bm fácil).',
    progressionLoop: ['D', 'Bm', 'G', 'A7', 'D', 'G', 'A7', 'D'],
    content: `ESTROFA 1
Si qui[D]sieras andar con[Bm]migo,
verías [G]qué lindo es el a[A7]mor;
lleva[G]ría tus tristezas [A7]lejos,
donde [D]nunca alumbrara el [A7]sol.

En las [D]mañanas de in[Bm]vierno,
cuando ha[G]ce frío en el cora[A7]zón,
te da[G]ría todo mi ca[A7]riño
y cal[G]marías mi obse[A7]sión. [D] [D7]

CORO
Porque [G]tú eres esa mu[A7]jer
que siem[F#m]pre soñé que[Bm]rer,
y hoy que [Em]te tengo tan [A7]cerquita
no sé [D]qué voy a ha[D7]cer;
me da [G]miedo que me re[A7]chaces
y que [F#m]dejes mo[Bm]rir
esta [Em]linda ilu[A7]sión que nace en [D]mí.`
  },

  {
    id: 'val_casa_en_el_aire',
    title: 'La Casa en el Aire',
    author: 'Rafael Escalona',
    category: 'vallenato',
    liturgicalType: 'Paseo Clásico',
    key: 'D',
    rhythmId: 'paseo_vallenato',
    bpm: 98,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'la casa en el aire guitarra acordes rafael escalona',
    theoryNote: '¡Solo 3 acordes sin cejilla (D, A7 y G)! La obra maestra de Rafael Escalona para su hija Ada Luz es la puerta de entrada más alegre al Vallenato.',
    progressionLoop: ['D', 'A7', 'D', 'D7', 'G', 'A7', 'D', 'A7'],
    content: `ESTROFA 1
Voy a ha[D]certe una casa en el [A7]aire
sola[G]mente pa' que [A7]vivas [D]tú,
después [D7]le pongo un letrero muy [G]grande
de nubes [D]blancas que [A7]diga "Ada [D]Luz".

CORO
Porque [A7]cuando Ada Luz sea seño[D]rita
y al[A7]guno le quiera hablar de a[D]mor,
el ti[D7]po tiene que ser avia[G]dor
para que [D]pueda ha[A7]cerle una vi[D]sita.

El que [A7]no vuele no sube a [D]ver a Ada Luz en las [A7]nubes,
porque [G]si no vuela a[D]llá no [A7]sube. [D]`
  },

  // ==========================================================================
  // CUMBIAS Y PORROS DEL FOLCLOR COLOMBIANO
  // ==========================================================================
  {
    id: 'col_la_piragua',
    title: 'La Piragua',
    author: 'José Barros',
    category: 'vallenato',
    liturgicalType: 'Cumbia Colombiana',
    key: 'Am',
    rhythmId: 'cumbia',
    bpm: 94,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_la_piragua',
    youtubeQuery: 'la piragua guitarra tutorial acordes cumbia',
    theoryNote: 'En el coro ("Era la piragua de Guillermo Cubillos") usa la famosa Cadencia Andaluza/Caribeña: Am → G → F → E7 (Im - bVII - bVI - V7).',
    progressionLoop: ['Am', 'G', 'F', 'E7', 'Am', 'Dm', 'E7', 'Am'],
    content: `ESTROFA 1
[Am]Me contaron los abuelos que hace [E7]tiempo
navegaba en el Cesar una pi[Am]ragua,
que partía del Banco, viejo [Dm]puerto,
a las [G]playas de a[E7]mor en Chimi[Am]chagua.

Capoteando el vendaval se estre[E7]mecía,
e impasible desafiaba la tor[Am]menta,
y un ejército de estrellas la se[Dm]guía
tacho[E7]nándola de luz y de le[Am]yenda.

CORO
Era la pi[Am]ragua de Guillermo Cu[G]billos,
era la pi[F]ragua, era la pi[E7]ragua;
era la pi[Am]ragua de Guillermo Cu[G]billos,
era la pi[F]ragua, [E7]era la pi[Am]ragua.`
  },

  {
    id: 'col_yo_me_llamo_cumbia',
    title: 'Yo Me Llamo Cumbia',
    author: 'Mario Gareña',
    category: 'vallenato',
    liturgicalType: 'Cumbia Clásica',
    key: 'Am',
    rhythmId: 'cumbia',
    bpm: 96,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'yo me llamo cumbia guitarra acordes tutorial',
    theoryNote: 'Combina Am con su dominante secundaria A7 → Dm ("Yo nací en las bellas playas caribes"). Marca con firmeza el bajo en 1 y 3 y el apagado en 2 y 4.',
    progressionLoop: ['Am', 'A7', 'Dm', 'G7', 'C', 'E7', 'Am', 'E7'],
    content: `ESTROFA 1
[Am]Yo me llamo cumbia, yo soy la [E7]reina por donde [Am]voy,
no hay una cadencia en el [E7]mundo que baile como [Am]yo.
Yo nací en las [A7]bellas playas ca[Dm]ribes de mi país,
[G7]soy barrancabermella, cartage[C]nera, yo soy de a[E7]hí.

CORO
[Am]Soy de Santa [A7]Marta, soy monte[Dm]riana,
pero eso [E7]sí: ¡yo soy colom[Am]biana!
¡Oh, [A7]tierra her[Dm]mosa donde na[Am]cí,
con el [E7]son de la cumbia soy fe[Am]liz!`
  },

  {
    id: 'col_colombia_tierra_querida',
    title: 'Colombia Tierra Querida',
    author: 'Lucho Bermúdez',
    category: 'vallenato',
    liturgicalType: 'Cumbia / Porro',
    key: 'Am',
    rhythmId: 'porro_colombiano',
    bpm: 104,
    difficulty: 2,
    featured: true,
    youtubeQuery: 'colombia tierra querida guitarra acordes lucho bermudez',
    theoryNote: '¡Magia armónica de Lucho Bermúdez! La estrofa está en La Menor (Am - Dm - E7) y en el coro ("Colombia, te hiciste grande") modula gloriosamente al Homónimo Mayor (La Mayor: A - E7 - A)!',
    progressionLoop: ['Am', 'Dm', 'E7', 'Am', 'A', 'E7', 'D', 'A'],
    content: `ESTROFA (En La Menor — Nostálgica y Majestuosa)
Co[Am]lombia tierra que[E7]rida, himno de fe y armo[Am]nía,
cantemos, cantemos [A7]todos grito de paz y ale[Dm]gría.
Vi[Dm]vamos siempre vi[Am]vamos a nuestra patria que[E7]rida:
tu [Dm]suelo es una ora[Am]ción y es un [E7]canto de la [Am]vida.

CORO (Modulación Luminosa a La Mayor)
¡Can[A]tando, cantando yo viviré, Co[E7]lombia tierra que[A]rida!
¡Can[A]tando, cantando yo viviré, Co[E7]lombia tierra que[A]rida!

Co[A]lombia, te hiciste [E7]grande con el furor de tu [A]gloria,
la A[A7]mérica toda [D]canta la floración de tu his[E7]toria.
Vi[D]vamos, siempre vi[A]vamos a nuestra [F#m]patria que[Bm]rida,
tu [E7]suelo es una oración y es un canto de la [A]vida.`
  },

  {
    id: 'col_carmen_de_bolivar',
    title: 'Carmen de Bolívar',
    author: 'Lucho Bermúdez (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.41)',
    category: 'vallenato',
    sourceMethod: 'keyner',
    liturgicalType: 'Porro Colombiano',
    key: 'A',
    rhythmId: 'porro_colombiano',
    keynerRhythmId: 'keyner_cumbia_porro',
    bpm: 108,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_keyner_carmen_bolivar',
    keynerIntro: '22-22-23-10 · 24-10-12-10 · 24-10-24-10 · 12-10 · 24-10-24-10-24-10-10-12-23 · 52-42-31-23 · 22-20 · 52-42-31-23 · 22-20 · 52-42-31-10-10-10-12-10-22-32 (BIS) (Cód. numérico)',
    youtubeQuery: 'carmen de bolivar guitarra acordes porro tutorial',
    theoryNote: 'El porro más emblemático de Colombia (Lucho Bermúdez, nacido en El Carmen de Bolívar en 1912) en el arreglo del libro: solo dos acordes, LA+ (A, tónica) y 5ª de La (E7, dominante). Ideal para dominar el rasgueo de porro sin preocuparte por los cambios. Toca la introducción en la TAB vinculada.',
    progressionLoop: ['A', 'E7', 'A', 'E7', 'A'],
    content: `ESTROFA 1
Carmen [A]querida tierra de amores, hay luz y ensueño bajo tu [E7]cielo...
Y primavera siempre en tu suelo, bajo tus soles llenos de ar[A]dores...
Como las mieles que dan tus cañas, tienen tus hembras los labios [E7]rojos...
Toda la fiebre de tus montañas, las llevan ellas dentro de los [A]ojos.

ESTRIBILLO (BIS)
Tierra de pla[E7]ceres... de luz y ale[A]gría...
De lindas mu[E7]jeres... Carmen tierra [A]mía...

ESTROFA 2
Llega la [A]fiesta de la Patrona, ahí va la chica guapa y mo[E7]rena...
El toro criollo salta a la arena... y el más cobarde se enguape[A]tona...
Baila la gente y a manantiales, corren los besos y los li[E7]cores...
Y unos ojazos ensoñadores, nos asesinan como pu[A]ñales...`
  },

  // ==========================================================================
  // REPERTORIO COLOMBIANO DEL LIBRO "HAGA MÚSICA CON LA GUITARRA" (KEYNER RAMÍREZ)
  // ==========================================================================
  {
    id: 'col_pueblito_viejo',
    title: 'Pueblito Viejo',
    author: 'José A. Morales (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.23)',
    category: 'vallenato',
    sourceMethod: 'keyner',
    liturgicalType: 'Vals Colombiano',
    key: 'Am',
    rhythmId: 'vals',
    keynerRhythmId: 'keyner_vals',
    bpm: 94,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_pueblito_viejo',
    keynerIntro: '32-21-20-32-30-43 · 43-42-40 · 32-20-32-30-43-42 · 42-40-53 (Cód. numérico)',
    youtubeQuery: 'pueblito viejo guitarra acordes jose a morales tutorial',
    theoryNote: 'Joya del repertorio de "Haga Música con la Guitarra": inicia en La Menor (LA-, 5ª de Re=A7, Re-, 5ª de La=E7) y en el coro modula luminosamente a su Homónimo Mayor (LA+, 5ª de Si=F#7, Si-, 5ª de La=E7). Activa el cifrado "DO+, LA-, 5ª" arriba para ver LA-, LA+ y 5ª DE.',
    progressionLoop: ['Am', 'A7', 'Dm', 'E7', 'Am', 'A', 'F#7', 'Bm', 'E7', 'A'],
    content: `ESTROFA (Tonalidad La Menor — LA-)
Lu[Am]nita consentida, col[A7]gada del [Dm]cielo,
como un faro[E7]lito que puso mi [Am]Dios,
para que alum[A7]braras las noches ca[Dm]lladas
de este pueblo [Am]viejo [E7]de mi cora[Am]zón.

ESTRIBILLO (Modulación a La Mayor — LA+)
Pue[A]blito de mis cuitas, de casas pequeñitas,
por tus calles tran[F#7]quilas co[Bm]rrió mi juven[E7]tud;
en ti aprendí a querer por la primera [A]vez
y nunca me enseñaste lo que es la ingratitud.

Hoy que vuelvo a tus [A7]lares trayendo mis can[D]tares
y con el alma en[Dm]ferma de tanto pade[A]cer,
quiero pueblito viejo morirme aquí en tu [E7]suelo,
bajo la luz del cielo que un día me vio na[A]cer.`
  },

  {
    id: 'col_espumas',
    title: 'Espumas',
    author: 'Jorge Villamil (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.28)',
    category: 'vallenato',
    sourceMethod: 'keyner',
    liturgicalType: 'Pasillo Colombiano',
    key: 'A',
    rhythmId: 'pasillo_colombiano',
    keynerRhythmId: 'keyner_pasillo',
    bpm: 116,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_espumas',
    keynerIntro: '10-10-10-12-12-10-10-23 · 23-12-12-10-10-23-23-10 · 32-32-32-31-20-32-44-23',
    youtubeQuery: 'espumas pasillo jorge villamil guitarra acordes tutorial',
    theoryNote: 'Pasillo clásico del Huila transcrito del libro «Haga Música con la Guitarra»: combina Tónica (A), 5ª de Si (F#7 → Bm) y 5ª de Re (A7 → D). Excelente para practicar el patrón de Pasillo Andino en 3/4.',
    progressionLoop: ['A', 'F#7', 'Bm', 'E7', 'A', 'A7', 'D', 'E7'],
    content: `ESTROFA 1
A[A]mores que se [F#7]fueron, a[Bm]mores peregri[E7]nos,
a[E7]mores que se fueron dejando en mi alma negros torbe[A]llinos.
I[A7]gual que las es[D]pumas que lleva el ancho [A]río,
se van mis ilu[E7]siones siendo destrozadas por el remo[A]lino.

CORO
Es[E7]pumas que se [A]van, bellas rosas via[Bm]jeras,
se alejan en dan[E7]zantes y en pequeños copos ornando el pai[A]saje:
¡ya [E7]nunca volve[A]rán!
Las es[D]pumas via[A]jeras como las ilu[E7]siones
que depararon [A]dichas pasa[D]jeras, como las ilu[A]siones.`
  },

  {
    id: 'col_oropel',
    title: 'Oropel',
    author: 'Jorge Villamil (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.20)',
    category: 'vallenato',
    sourceMethod: 'keyner',
    liturgicalType: 'Vals / Pasillo',
    key: 'Em',
    rhythmId: 'pasillo_colombiano',
    keynerRhythmId: 'keyner_pasillo',
    bpm: 102,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_oropel',
    keynerIntro: '52-52-52-20-30-32-30-44 · 30-32-30-44-42 · 42-44-30-42-40-53',
    youtubeQuery: 'oropel jorge villamil guitarra acordes letra',
    theoryNote: '¡Gran enseñanza armónica del libro! Emplea el acorde DIS. (D#dim7) como tensión dramática antes de 5ª de Mi (B7), y pasa de Mi Menor (MI-) a Mi Mayor (MI+) con su 5ª de La (E7 → A).',
    progressionLoop: ['Em', 'Am', 'B7', 'Em', 'C', 'D#dim7', 'E', 'E7', 'A'],
    content: `ESTROFA (Mi Menor — MI-)
No [Em]vuelvas a decir ja[Am]más [B7]que has triunfado en la [Em]vida,
en [B7]cosas de fortuna o en cosas del a[Em]mor.
Porque si apuestas [Am]una vez [B7]y pierdes la par[Em]tida,
hoy [C]juegas la ruleta y en sus vueltas [B7]locas ganas oro[E]pel.

ESTRIBILLO (Mi Mayor — MI+)
Si a[D#dim7]puestas al amor, ¡[B7]cuántas traiciones, cuántas tris[E]tezas!
Cuántos desengaños te [B7]quedas cuando el amor se aleja como en las noches [A]negras,
sin [B7]luna y sin es[E]trellas. Amigo, cuánto tienes, cuánto [B7]vales:
principio de la actual filoso[E]fía; a[E7]migo, no arriesgues la par[A]tida,
to[B7]memos este trago, brin[E]demos por la vida, pues todo es oro[E]pel.`
  },

  {
    id: 'col_pescador_lucero',
    title: 'Pescador, Lucero y Río',
    author: 'José A. Morales (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.31)',
    category: 'vallenato',
    sourceMethod: 'keyner',
    liturgicalType: 'Pasillo Colombiano',
    key: 'D',
    rhythmId: 'pasillo_colombiano',
    keynerRhythmId: 'keyner_pasillo',
    bpm: 108,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_pescador_lucero',
    keynerIntro: '32-20-21-20-32-21 · 10-23 · 23-21 · 20 · 23-22-10-23-20-32 · 44-32-23-10',
    youtubeQuery: 'pescador lucero y rio guitarra acordes jose a morales',
    theoryNote: 'Alterna con maestría entre Re Mayor (RE+) y Re Menor (RE-) para narrar la historia trágica del pescador: observa cómo 5ª de Sol (D7) resuelve tanto a Sol Mayor (SOL+) como a Sol Menor (SOL-).',
    progressionLoop: ['D', 'A7', 'D', 'D7', 'G', 'Dm', 'Gm', 'Em'],
    content: `ESTROFA 1 (Re Mayor — RE+)
[D]Cuentan que hubo un pescador bar[A7]quero que pescaba de [D]noche
en el [D7]río, que una vez con su [G]red pescó un lu[D]cero,
y fe[A7]liz lo lle[D]vó a su bo[D]hío.

ESTROFA 2 (Re Menor — RE-)
Que desde en[Dm]tonces se iluminó el bo[A7]hío porque tenía allí a su lu[D7]cero,
que no quiso volver [Gm]más por el [Dm]río desde esa [A7]noche el pescador bar[Dm]quero.

ESTRIBILLO
Y dicen que de [D]pronto se oscu[B7]reció el bo[Em]hío, [A7]
y sin [D]vida encontraron al bar[D7]quero;
porque de [G]celos se desbordó aquel [D]río,
en[B7]tró al bo[Em]hío y [A7]se robó el lu[D]cero.`
  },

  {
    id: 'col_al_sur',
    title: 'Al Sur (Canto del Tolima Grande)',
    author: 'Jorge Villamil (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.24)',
    category: 'vallenato',
    sourceMethod: 'keyner',
    liturgicalType: 'Vals / Sanjuanero',
    key: 'Am',
    rhythmId: 'guabina_andina',
    keynerRhythmId: 'keyner_guabina',
    bpm: 104,
    difficulty: 1,
    featured: true,
    keynerIntro: '50-52-53-40 · 40-40-43 · 43-43-53 · 53-53-42 · 42-42-52 · 52-52-40-53-52-50',
    youtubeQuery: 'al sur jorge villamil guitarra acordes tutorial',
    theoryNote: 'Ejemplo perfecto de la Tabla de Relaciones Armónicas: usa Tónica (Am), 5ª de La (E7), 5ª de Do (G7 → C), Subdominante (Dm) y modula a La Mayor (A - D - E7) al decir "¡Al sur!".',
    progressionLoop: ['Am', 'E7', 'G7', 'C', 'Dm', 'A', 'D', 'E7'],
    content: `ESTROFA (En La Menor — LA-)
A[Am]zules se miran los [E7]cerros en la leja[Am]nía,
pai[G7]sajes de ar[C]dientes lla[Dm]nuras con sus arro[Am]zales de [B7]verde co[E7]lor.
En [Am]noches, noches de ve[E7]rano, brillan los lu[Am]ceros
con [G7]gran esplen[C]dor; la [Dm]brisa que viene del [Am]río
me dice hasta [E7]luego, yo le digo a[A]diós.

CORO (En La Mayor — LA+)
¡Al [E7]sur, al sur, al [A]sur del cerro del Pacandé,
en[E7]tre chaparrales y entre sa[A]manes reina la alegría que adorna el pai[E7]saje!
Al sur, al [A]sur del cerro del Pacan[E7]dé
está la tierra bo[A]nita, la tierra del [E7]Huila que me vio na[A]cer.`
  },

  {
    id: 'col_el_ano_viejo',
    title: 'El Año Viejo',
    author: 'Crescencio Salcedo (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.40)',
    category: 'vallenato',
    sourceMethod: 'keyner',
    liturgicalType: 'Porro / Parranda',
    key: 'Am',
    rhythmId: 'cumbia',
    keynerRhythmId: 'keyner_cumbia_porro',
    bpm: 108,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_keyner_el_ano_viejo',
    keynerIntro: '50-42-32-21-20-32-21-20-23 · 20 · 52-42-31-20-20-23-21-10',
    youtubeQuery: 'el ano viejo guitarra acordes tutorial facil',
    theoryNote: '¡El himno colombiano de fin de año! Ideal para principiantes: toda la canción gira únicamente entre dos acordes en el método numérico: La Menor (LA-) y 5ª de La (E7), entrenando la alternancia de Bajos B1 y B2.',
    progressionLoop: ['Am', 'E7', 'E7', 'Am'],
    content: `ESTROFA 1
Yo no ol[Am]vido el año [E7]viejo porque me ha dejado cosas muy [Am]buenas;
yo no ol[Am]vido el año [E7]viejo porque me ha dejado cosas muy [Am]buenas.

CORO
Me dejó una [E7]chiva, una burra negra, una yegua blanca y una buena [Am]suegra;
suegra, ay, me dejó una chi[E7]vita, una burra muy negrita,
una yegua muy blanquita y una buena [Am]suegra.
Me dejó una [E7]chiva, una burra negra, una yegua blanca y una buena [Am]suegra;
me dejó cosa muy [E7]buena, cosa muy bo[Am]nita.`
  },

  {
    id: 'col_cuando_escuches_este_vals',
    title: 'Cuando Escuches Este Vals',
    author: 'Tradicional · popular mexicana (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.21)',
    category: 'popular',
    occasion: 'Serenata',
    sourceMethod: 'keyner',
    liturgicalType: 'Vals',
    key: 'G',
    rhythmId: 'vals',
    keynerRhythmId: 'keyner_vals',
    bpm: 96,
    difficulty: 1,
    featured: true,
    keynerIntro: '23-22-23-10-23-20-21 · 12-12-13-15-13-12-13 · 17-17-17-18-17-13-15 · 15-13-12 · 13 · 12-10-23 (BIS) (Cód. numérico)',
    youtubeQuery: 'cuando escuches este vals guitarra acordes',
    theoryNote: 'Vals de dos acordes en las estrofas: SOL+ (G, tónica) y 5ª de Sol (D7, dominante). El estribillo añade DO+ (C, subdominante): I – IV – V7 completos. Ideal para el BUM-chas-chas en 3/4. Activa el cifrado "DO+, LA-, 5ª" para ver SOL+, 5ª DE SOL y DO+.',
    progressionLoop: ['G', 'D7', 'G', 'C', 'G', 'D7', 'G'],
    content: `ESTROFA 1
[G]Cuando escuches este [D7]vals... has un recuerdo de [G]mí...
Piensa en los besos de a[D7]mor... que me diste y que te [G]di...
Y si alguien quiere ro[D7]bar... tu divino cora[G]zón...
Dile que mi alma es de [D7]ti... y la tuya... tengo [G]yo.

ESTROFA 2
Cómo qu[D7]ieres... ángel mío... que te olvide si eres mi ilu[G]sión...
Si en el cielo, en la tierra y el [D7]mar... en la tumba estaremos los [G]dos...
Cómo qu[D7]ieres... ángel mío... que te olvide si eres mi ilu[G]sión...

ESTRIBILLO (BIS)
Si mi [C]vida... solo es [G]tuya... y tu[D7]yo es mi cora[G]zón...
Si mi [C]vida... solo es [G]tuya... y tu[D7]yo es mi cora[G]zón...`
  },

  {
    id: 'col_a_la_nanita_nana',
    title: 'A la Nanita Nana',
    author: 'Tradicional española · atribuida a José Ramón Gomis (1904) (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra»)',
    category: 'popular',
    occasion: 'Navidad',
    sourceMethod: 'keyner',
    liturgicalType: 'Villancico · Vals',
    key: 'Am',
    rhythmId: 'vals',
    keynerRhythmId: 'keyner_vals',
    bpm: 88,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_nanita_nana',
    keynerIntro: '32 · 32-20-21-23-10 · 10 · 10-11-23-10 · 10 · 10-11-23-15 · 10 · 23 · 10-11-13-11-10 · 21 · 23-10-21-23 · 20 · 21-23-20-21 · 32 (BIS) (Cód. numérico)',
    youtubeQuery: 'a la nanita nana guitarra acordes villancico',
    theoryNote: 'Villancico de cuna en 3/4. La estrofa está en La menor (LA- = Am, RE- = Dm, 5ª de La = E7) y la parte de "Fuentecilla" pasa a su homónimo La Mayor (LA+ = A): misma dominante E7 para ambos modos. Activa el cifrado "DO+, LA-, 5ª" para ver LA-, LA+, RE- y 5LA.',
    progressionLoop: ['Am', 'Dm', 'Am', 'E7', 'Am', 'A', 'E7', 'A', 'Dm', 'A', 'E7', 'A'],
    content: `ESTROFA 1 (La menor — BIS)
[Am]A la nanita nana... nanita
nana... nanita ea... [Dm]mi... Jesús
tiene [Am]sueño... bendito [E7]sea...
bendito [Am]sea...

FUENTECILLA (La Mayor — BIS)
Fuente[A]cilla que corres... [E7]clara y
so[A]nora... ruiseñor que en la selva...
can[E7]tando [A]llora... [Dm]callad mientras
la [A]cuna... [E7]se balan[A]cea... [Dm]a la
nanita [A]nana... [E7]nanita [A]ea...

ESTROFA 2
[Am]A la nanita nana... nanita nana... nanita ea [Dm]mi Jesús tiene [Am]sueño bendito
[E7]sea... bendito [Am]sea... mano[A]jito de rosas... [E7]y de ale[A]líes, ¿qué es lo que estás
soñando... [E7]que te son[A]ríes...? ¿[Dm]Cuáles son esos [A]sueños... [E7]dilo alma [A]mía...?
[Dm]¿Qué es lo que mur[A]muras [E7]que te son[A]ríes...?

FINAL
[Am]A la nanita nana... nanita nana... nanita ea [Dm]mi Jesús tiene [Am]sueño bendito
[E7]sea... bendito [Am]sea...`
  },

  {
    id: 'col_vamos_pastorcitos',
    title: 'Vamos, Vamos Pastorcitos',
    author: 'Villancico tradicional · atribuido a Fray Tomás Becerra (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.100)',
    category: 'popular',
    occasion: 'Navidad',
    sourceMethod: 'keyner',
    liturgicalType: 'Villancico · Vals rápido',
    key: 'A',
    rhythmId: 'vals',
    keynerRhythmId: 'keyner_vals',
    bpm: 150,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_vamos_pastorcitos',
    keynerIntro: '10-10-10-10-12-10-12-10-12-10-14 · 23 · 23-23-23-23-10-23-10-23-10-23-12 · 22 · 10-10-10-10-12-10 · 10-10-15-14-14-12 · 17-15-14-15-14-12-12-10 · 10-10-10-12-14-12-10-23-22-20-32 (Cód. numérico)',
    youtubeQuery: 'vamos vamos pastorcitos villancico guitarra acordes',
    theoryNote: 'Vals rápido en La Mayor: LA+ (A) y 5ª de La (E7) sostienen casi toda la canción. En "veremos todos al Dios del amor" aparece la 5ª de Re (A7), dominante secundaria que lleva a RE+ (D, subdominante): I – V7/IV – IV. Activa el cifrado "DO+, LA-, 5ª" para ver LA+, 5LA, 5RE y RE+.',
    progressionLoop: ['A', 'E7', 'A', 'A7', 'D', 'A', 'E7', 'A'],
    content: `ESTROFA 1
[A]Vamos, vamos, vamos, vamos
pastor[E7]citos... vamos, vamos,
vamos, vamos a Be[A]lén... y
veremos [A7]todos al Dios del a[D]mor...
con los perfumes del [A]alma...
y los home[E7]najes de la adora[A]ción...

ESTROFA 2
En el [A]portal... de Belén...
hay estrellas, sol y [E7]luna, la Virgen
y San Jo[A]sé... la Virgen y San
Jo[E7]sé y el Niño Dios en la [A]cuna...

CORO
Vamos, vamos, [A]vamos, vamos pastor[E7]citos... vamos, vamos, vamos, vamos
a Be[A]lén... y veremos [A7]todos al Dios del a[D]mor... con los perfumes del [A]alma
y los home[E7]najes de la adora[A]ción... entre tanto, San José... lo acaricia en
sus [E7]brazos... y la Virgen Ma[A]ría... y la Virgen Ma[E7]ría... lo acaricia en su
re[A]gazo... Vamos, vamos, vamos, vamos pastor[E7]citos...

ESTROFA 3
Pastor[A]citos... gran noticia... grata nueva... os voy a [E7]dar... que tres Reyes
del o[A]riente... que tres Reyes del o[E7]riente... se dirigen al por[A]tal...
Vamos, vamos, vamos, vamos pastor[E7]citos... [A]`
  },
  // ==========================================================================
  // CANCIONES PARA TODOS (DOMINIO PÚBLICO / TRADICIONALES)
  // Repertorio que todo guitarrista debería saber tocar en una reunión.
  // Solo se incluyen obras tradicionales o de dominio público.
  // ==========================================================================
  {
    id: 'pop_cumpleanos_feliz',
    title: 'Cumpleaños Feliz',
    author: 'Mildred J. Hill y Patty S. Hill (1893, melodía "Good Morning to All") · letra en español tradicional',
    category: 'popular',
    occasion: 'Cumpleaños',
    key: 'G',
    rhythmId: 'vals',
    bpm: 100,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_cumpleanos_feliz',
    youtubeQuery: 'cumpleaños feliz guitarra acordes fácil vals',
    theoryNote: 'Vals en 3/4 que empieza en anacrusa: "Cum-ple" suena ANTES del primer tiempo fuerte. Solo usa tónica (G), dominante (D7) y subdominante (C), con G7 como puente hacia C.',
    progressionLoop: ['G', 'D7', 'D7', 'G', 'G7', 'C', 'D7', 'G'],
    content: `Cumple[G]años fe[D7]liz,
te de[D7]seamos a [G]ti,
cumple[G7]años, que[C]rido (nombre),
cumple[G]años fe[D7]li[G]z.`
  },

  {
    id: 'pop_las_mananitas',
    title: 'Las Mañanitas',
    author: 'Tradicional mexicana',
    category: 'popular',
    occasion: 'Cumpleaños',
    key: 'G',
    rhythmId: 'vals',
    bpm: 96,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'las mañanitas guitarra acordes fácil',
    theoryNote: 'Mismas tres funciones que "Cumpleaños Feliz" (G, C, D7) y el puente G7 → C: si dominas una, ya casi tienes la otra.',
    progressionLoop: ['G', 'D7', 'G', 'G7', 'C', 'D7', 'G'],
    content: `ESTROFA 1
[G]Estas son las maña[D7]nitas
que cantaba el rey Da[G]vid;
hoy por ser día de tu [G7]santo
te las [C]cantamos a [D7]ti. [G]

ESTROFA 2
[G]Despierta, mi bien, des[D7]pierta,
mira que ya ama[G]neció;
ya los pajarillos [G7]cantan,
la [C]luna ya se [D7]me[G]tió.`
  },

  {
    id: 'pop_noche_de_paz',
    title: 'Noche de Paz',
    author: 'Franz X. Gruber (música, 1818) y Joseph Mohr (letra, 1816) · traducción tradicional al español',
    category: 'popular',
    occasion: 'Navidad',
    key: 'C',
    rhythmId: 'vals',
    bpm: 72,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_noche_de_paz',
    youtubeQuery: 'noche de paz guitarra acordes fácil arpegio',
    theoryNote: 'Ideal para arpegiar p-i-m-a en 3/4. Usa I (C), IV (F) y V7 (G7): la columna vertebral de miles de canciones.',
    progressionLoop: ['C', 'G7', 'C', 'F', 'C', 'F', 'C', 'G7', 'C'],
    content: `[C]Noche de paz, noche de amor,
[G7]todo duerme en de[C]rredor.
[F]Entre los astros que es[C]parcen su luz,
[F]bella anunciando al ni[C]ñito Jesús,
[G7]brilla la estrella de [C]paz,
[C]brilla la [G7]estrella de [C]paz.`
  },

  {
    id: 'pop_arroz_con_leche',
    title: 'Arroz con Leche',
    author: 'Tradicional infantil',
    category: 'popular',
    occasion: 'Infantil',
    key: 'C',
    rhythmId: 'marcha',
    bpm: 100,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'arroz con leche guitarra acordes',
    theoryNote: 'Solo dos acordes: C (reposo) y G7 (tensión). Perfecta para practicar el cambio C ⇄ G7 sin detener la mano derecha.',
    progressionLoop: ['C', 'G7', 'G7', 'C'],
    content: `[C]Arroz con leche, me quiero ca[G7]sar
con una señorita de San Nico[C]lás,
que sepa co[C]ser, que sepa bor[G7]dar,
que sepa abrir la puerta para ir a ju[C]gar.`
  },

  {
    id: 'pop_los_pollitos',
    title: 'Los Pollitos Dicen',
    author: 'Tradicional infantil',
    category: 'popular',
    occasion: 'Infantil',
    key: 'C',
    rhythmId: 'marcha',
    bpm: 92,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'los pollitos dicen guitarra acordes',
    theoryNote: 'Dos acordes (C y G7) y frases cortas: excelente primera canción para cantar mientras tocas.',
    progressionLoop: ['C', 'G7', 'G7', 'C'],
    content: `Los po[C]llitos dicen
pío, pío, [G7]pío,
cuando tienen [G7]hambre,
cuando tienen [C]frío.

La ga[C]llina busca
el maíz y el [G7]trigo,
les da la co[G7]mida
y les presta a[C]brigo.`
  },

  {
    id: 'pop_estrellita',
    title: 'Estrellita, ¿Dónde Estás?',
    author: 'Melodía tradicional francesa (s. XVIII)',
    category: 'popular',
    occasion: 'Infantil',
    key: 'C',
    rhythmId: 'negras',
    bpm: 90,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_estrellita',
    youtubeQuery: 'estrellita donde estas guitarra acordes melodía',
    theoryNote: 'I (C), IV (F) y V7 (G7) con un acorde por cada dos sílabas. Toca la melodía en la TAB vinculada: solo usa las cuerdas 3ª, 4ª y 5ª en primera posición.',
    progressionLoop: ['C', 'F', 'C', 'F', 'C', 'G7', 'C'],
    content: `[C]Estrellita, [F]¿dónde es[C]tás?
[F]Me pre[C]gunto [G7]qué se[C]rás.
[C]En el [F]cielo [C]y en el [G7]mar,
[C]un dia[F]mante [C]de ver[G7]dad.
[C]Estrellita, [F]¿dónde es[C]tás?
[F]Me pre[C]gunto [G7]qué se[C]rás.`
  },

  {
    id: 'pop_campana_sobre_campana',
    title: 'Campana sobre Campana',
    author: 'Villancico tradicional andaluz',
    category: 'popular',
    occasion: 'Navidad',
    key: 'Am',
    rhythmId: 'marcha',
    bpm: 104,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'campana sobre campana guitarra acordes',
    theoryNote: 'La estrofa vive en La menor (Am ⇄ E7) y el coro pasa a su relativo mayor (G → C): escucha cómo cambia el color sin cambiar de armadura.',
    progressionLoop: ['Am', 'E7', 'E7', 'Am', 'G', 'C', 'G', 'C', 'E7'],
    content: `ESTROFA
[Am]Campana sobre campana,
y sobre campana [E7]una,
asómate a la ven[E7]tana,
verás al Niño en la [Am]cuna.

CORO
[G]Belén, campanas de Be[C]lén,
que los [G]ángeles tocan,
¿qué nuevas me tra[C]éis? [E7]`
  },

  {
    id: 'pop_los_peces_en_el_rio',
    title: 'Los Peces en el Río',
    author: 'Villancico tradicional español',
    category: 'popular',
    occasion: 'Navidad',
    key: 'Am',
    rhythmId: 'marcha',
    bpm: 110,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'los peces en el rio guitarra acordes',
    theoryNote: 'Estrofa en La menor con su dominante E7; el coro visita G y C (relativo mayor) y vuelve con E7 → Am.',
    progressionLoop: ['Am', 'E7', 'E7', 'Am', 'G', 'C', 'G', 'C', 'E7', 'Am'],
    content: `ESTROFA
La [Am]Virgen se está peinando
entre cortina y cor[E7]tina,
los cabellos son de [E7]oro
y el peine de plata [Am]fina.

CORO
Pero [G]mira cómo beben
los peces en el [C]río,
pero [G]mira cómo beben
por ver al Dios na[C]cido.
[E7]Beben y beben y vuelven a be[Am]ber,
los [E7]peces en el río por ver a Dios na[Am]cer.`
  },

  {
    id: 'pop_cielito_lindo',
    title: 'Cielito Lindo',
    author: 'Quirino Mendoza y Cortés (1882)',
    category: 'popular',
    occasion: 'Serenata',
    key: 'G',
    rhythmId: 'vals',
    bpm: 108,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'cielito lindo guitarra acordes vals',
    theoryNote: 'Vals de serenata con G, D7 y el puente G7 → C en el coro "¡Ay, ay, ay, ay!".',
    progressionLoop: ['G', 'D7', 'D7', 'G', 'G7', 'C', 'G', 'D7', 'G'],
    content: `ESTROFA
De la Sierra [G]Morena,
cielito lindo, vienen ba[D7]jando
un par de ojitos [D7]negros,
cielito lindo, de contra[G]bando.

CORO
[G7]¡Ay, ay, ay, [C]ay!
Canta y no [G]llores,
porque cantando se a[D7]legran,
cielito lindo, los cora[G]zones.`
  },
  // ==========================================================================
  // VILLANCICOS DE NAVIDAD (TRADICIONALES / DOMINIO PÚBLICO)
  // Novena de Aguinaldos y villancicos populares de tradición oral.
  // ==========================================================================
  {
    id: 'nav_tutaina',
    title: 'Tutaina',
    author: 'Villancico tradicional colombiano',
    category: 'popular',
    occasion: 'Navidad',
    key: 'G',
    rhythmId: 'marcha',
    bpm: 112,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'tutaina villancico guitarra acordes',
    theoryNote: 'El villancico más cantado en la Novena de Aguinaldos: solo G y D7, en marcha alegre de 2/4. Ideal para acompañar a los niños con un rasgueo ↓ ↑ por pulso.',
    progressionLoop: ['G', 'D7', 'D7', 'G'],
    content: `ESTROFA 1
Los pas[G]tores de Belén
vienen a adorar al [D7]Niño;
la Virgen y San Jo[D7]sé
los reciben con ca[G]riño.

CORO
Tu[G]taina, tuturumá,
tutaina, tuturu[D7]maina,
tutaina, tuturu[D7]má, turumá,
tutaina, tuturu[G]maina.

ESTROFA 2
Tres [G]reyes vienen también
con incienso, mirra y [D7]oro,
a ofrendar a Dios su [D7]bien
como el más grande te[G]soro.`
  },

  {
    id: 'nav_vamos_pastores',
    title: 'Vamos, Pastores, Vamos',
    author: 'Villancico tradicional',
    category: 'popular',
    occasion: 'Navidad',
    key: 'C',
    rhythmId: 'vals',
    bpm: 104,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'vamos pastores vamos villancico guitarra acordes',
    theoryNote: 'Vals de Novena con dos acordes (C y G7): practica el BUM · chas · chas mientras cantas.',
    progressionLoop: ['C', 'G7', 'G7', 'C'],
    content: `CORO
[C]Vamos, pastores, vamos,
vamos a Be[G7]lén,
a ver en aquel [G7]Niño
la gloria del E[C]dén,
a ver en aquel [G7]Niño
la gloria del E[C]dén.

ESTROFA
[C]Ese precioso Niño,
yo me muero por [G7]él;
sus ojitos me en[G7]cantan,
su boquita tam[C]bién.`
  },

  {
    id: 'nav_dulce_jesus_mio',
    title: 'Dulce Jesús Mío (Gozos de la Novena)',
    author: 'Novena de Aguinaldos: Fray Fernando de Jesús Larrea (s. XVIII) y Madre María Ignacia Samper (s. XIX) · tradicional',
    category: 'popular',
    occasion: 'Navidad',
    key: 'G',
    rhythmId: 'vals',
    bpm: 96,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'dulce jesus mio gozos novena aguinaldos guitarra acordes',
    theoryNote: 'Los gozos se cantan cada noche de la Novena (16 al 24 de diciembre): una persona canta la estrofa y todos responden con el estribillo. Solo G, C y D7.',
    progressionLoop: ['G', 'C', 'D7', 'G'],
    content: `ESTRIBILLO
[G]Dulce Jesús mío,
mi [C]Niño ado[G]rado,
¡ven a nuestras [D7]almas!
¡Ven, no tardes [G]tanto!

GOZO 1
[G]¡Oh, Sapiencia suma
del [C]Dios sobe[G]rano,
que a nivel de un [D7]niño
te hayas reba[G]jado!
[G]¡Oh, divino Niño,
ven para ense[C]ñarnos
la prudencia que [D7]hace
verdaderos [G]sabios!`
  },

  {
    id: 'nav_hacia_belen_burra',
    title: 'Hacia Belén Va una Burra',
    author: 'Villancico tradicional español',
    category: 'popular',
    occasion: 'Navidad',
    key: 'C',
    rhythmId: 'marcha',
    bpm: 116,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'hacia belen va una burra villancico guitarra acordes',
    theoryNote: 'Marcha con C, F y G7: el coro "María, María" introduce F (subdominante) antes de volver a C.',
    progressionLoop: ['C', 'G7', 'C', 'F', 'C', 'G7', 'C'],
    content: `ESTROFA 1
[C]Hacia Belén va una burra, rin, rin,
yo me remendaba, yo me remendé,
yo me eché un remiendo, yo me lo qui[G7]té,
cargada de choco[C]late.

ESTROFA 2
[C]Lleva su chocolatera, rin, rin,
yo me remendaba, yo me remendé,
yo me eché un remiendo, yo me lo qui[G7]té,
su molinillo y su a[C]nafe.

CORO
[F]María, María,
ven acá co[C]rriendo,
que el chocola[G7]tillo
se lo están co[C]miendo.`
  },

  {
    id: 'nav_arre_borriquito',
    title: 'Arre Borriquito',
    author: 'Villancico tradicional español',
    category: 'popular',
    occasion: 'Navidad',
    key: 'C',
    rhythmId: 'marcha',
    bpm: 120,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'arre borriquito villancico guitarra acordes',
    theoryNote: 'Solo C y G7 a paso de marcha: perfecto para la primera Navidad con guitarra.',
    progressionLoop: ['C', 'G7', 'G7', 'C'],
    content: `[C]Arre, borriquito,
arre, burro, [G7]arre,
anda más de[G7]prisa,
que llegamos [C]tarde.
[C]Arre, borriquito,
vamos a Be[G7]lén,
que mañana es [G7]fiesta
y al otro tam[C]bién.`
  },

  {
    id: 'nav_venid_fieles',
    title: 'Venid, Fieles Todos (Adeste Fideles)',
    author: 'John Francis Wade (s. XVIII) · traducción tradicional al español',
    category: 'popular',
    occasion: 'Navidad',
    key: 'G',
    rhythmId: 'negras',
    bpm: 88,
    difficulty: 2,
    featured: true,
    youtubeQuery: 'venid fieles todos adeste fideles guitarra acordes',
    theoryNote: 'Himno solemne en 4/4: cambio de acorde casi en cada palabra. Practica G, C, D y Em lento antes de cantarlo.',
    progressionLoop: ['G', 'D', 'G', 'C', 'G', 'D', 'Em', 'D', 'A7', 'D'],
    content: `[G]Venid, fieles [D]todos,
[G]a Be[C]lén va[G]ya[D]mos,
de [Em]gozo triun[D]fantes,
[A7]henchidos de a[D]mor,
y al [G]Rey de los cielos
[D]contemplar po[G]dremos.

[G]Venid, adoremos,
venid, adoremos,
venid, ado[C]remos
a [G]Cristo el [D7]Se[G]ñor.`
  },

  {
    id: 'nav_riu_riu_chiu',
    title: 'Riu, Riu, Chiu',
    author: 'Cancionero de Upsala (1556) · anónimo, atribuido a Mateo Flecha el Viejo',
    category: 'popular',
    occasion: 'Navidad',
    key: 'Am',
    rhythmId: 'marcha',
    bpm: 108,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'riu riu chiu villancico guitarra acordes',
    theoryNote: 'Villancico renacentista en La menor con Am, G y E7: un estribillo coral que todos repiten tras cada estrofa.',
    progressionLoop: ['Am', 'G', 'Am', 'E7', 'Am'],
    content: `ESTRIBILLO
[Am]Riu, riu, chiu,
la guarda ri[G]bera;
Dios guardó el [Am]lobo
de nuestra cor[E7]dera,
Dios guardó el [Am]lobo
de nuestra cor[E7]de[Am]ra.

ESTROFA
[Am]El lobo rabioso
la quiso mor[G]der,
mas Dios pode[Am]roso
la supo defen[E7]der;
quísola ha[Am]cer
que no pudiese pe[G]car,
ni aun origi[Am]nal
esta Virgen no tu[E7]vie[Am]ra.`
  },
  // ==========================================================================
  // VILLANCICOS MODERNOS CON DERECHOS VIGENTES (SOLO ACORDES + FRAGMENTO)
  // Se reconoce su autoría y se remite a la versión oficial para la letra.
  // ==========================================================================
  {
    id: 'nav_mi_burrito_sabanero',
    title: 'Mi Burrito Sabanero',
    author: 'Hugo Blanco (1972) · popularizado por el Coro Infantil Venezolano',
    category: 'popular',
    occasion: 'Navidad',
    excerptOnly: true,
    rightsNote: 'Obra con derechos de autor vigentes: se muestran los acordes y un fragmento breve de la letra con fines educativos (derecho de cita, art. 31 Ley 23 de 1982), citando autor y título. Aprende la letra completa con la versión oficial.',
    key: 'G',
    rhythmId: 'marcha',
    bpm: 120,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'mi burrito sabanero coro infantil venezolano oficial',
    theoryNote: 'Aguinaldo venezolano en G con solo G, C y D7. El coro "tuki tuki" es ideal para que los niños canten mientras la guitarra marca el paso del burrito.',
    progressionLoop: ['G', 'D7', 'D7', 'G', 'G', 'C', 'D7', 'G'],
    content: `FRAGMENTO (cita)
Con mi bu[G]rrito sabanero
voy camino de Be[D7]lén...

ACORDES DEL CORO
[G]Tuki tuki... [C]tuki tuki... [D7]tuki tuki... [G]tuki ta`
  },

  {
    id: 'nav_el_tamborilero',
    title: 'El Tamborilero',
    author: 'Katherine K. Davis, Henry Onorati y Harry Simeone (1958, «The Little Drummer Boy») · versión en español popularizada por Raphael',
    category: 'popular',
    occasion: 'Navidad',
    excerptOnly: true,
    rightsNote: 'Obra con derechos de autor vigentes: se muestran los acordes y un fragmento breve de la letra con fines educativos (derecho de cita, art. 31 Ley 23 de 1982), citando autor y título. Aprende la letra completa con la versión oficial.',
    key: 'G',
    rhythmId: 'marcha',
    bpm: 100,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'el tamborilero raphael oficial',
    theoryNote: 'Marcha en G (G, C, D): el "ro-po-pom-pom" imita el tambor; practica el rasgueo apagado (✕) en los tiempos 2 y 4.',
    progressionLoop: ['G', 'C', 'G', 'D', 'G'],
    content: `FRAGMENTO (cita)
[G]El camino que lleva a Be[C]lén
baja hasta el [G]valle que la nieve cu[D]brió...

ACORDES DEL ESTRIBILLO
[G]Ro-po-pom-pom, [C]ro-po-pom-pom, [D]ro-po-pom-[G]pom`
  },

  {
    id: 'nav_feliz_navidad',
    title: 'Feliz Navidad',
    author: 'José Feliciano (1970)',
    category: 'popular',
    occasion: 'Navidad',
    excerptOnly: true,
    rightsNote: 'Obra con derechos de autor vigentes: se muestran los acordes y un fragmento breve de la letra con fines educativos (derecho de cita, art. 31 Ley 23 de 1982), citando autor y título. Aprende la letra completa con la versión oficial.',
    key: 'D',
    rhythmId: 'pop_folk',
    bpm: 148,
    difficulty: 1,
    featured: true,
    youtubeQuery: 'feliz navidad jose feliciano oficial',
    theoryNote: 'Progresión cíclica IV – V – I – VIm (G – A – D – Bm) en Re Mayor: la misma en toda la canción, ideal para afianzar el rasgueo 4/4.',
    progressionLoop: ['G', 'A', 'D', 'Bm'],
    content: `FRAGMENTO (cita)
[G]Feliz Navi[A]dad... [D] [Bm]

ACORDES DEL CICLO COMPLETO
[G] [A] [D] [Bm]`
  },

  {
    id: 'nav_blanca_navidad',
    title: 'Blanca Navidad',
    author: 'Irving Berlin (1942, «White Christmas») · versión en español popular',
    category: 'popular',
    occasion: 'Navidad',
    excerptOnly: true,
    rightsNote: 'Obra con derechos de autor vigentes: se muestran los acordes y un fragmento breve de la letra con fines educativos (derecho de cita, art. 31 Ley 23 de 1982), citando autor y título. Aprende la letra completa con la versión oficial.',
    key: 'C',
    rhythmId: 'balada_pop',
    bpm: 76,
    difficulty: 2,
    featured: true,
    youtubeQuery: 'blanca navidad version en español oficial',
    theoryNote: 'Balada lenta en Do con C, Dm, G7 y F: buen ejercicio de cambios suaves y arpegio p-i-m-a.',
    progressionLoop: ['C', 'Dm', 'G7', 'C', 'F', 'G7', 'C'],
    content: `FRAGMENTO (cita)
[C]Oh, blanca Navi[Dm]dad... [G7] [C]

ACORDES DE LA ESTROFA
[C] [Dm] [G7] [C] [F] [G7] [C]`
  },

  {
    id: 'nav_navidad_jingle_bells',
    title: 'Navidad, Navidad (Jingle Bells)',
    author: 'James Lord Pierpont (1857, «Jingle Bells») · adaptación popular en español',
    category: 'popular',
    occasion: 'Navidad',
    excerptOnly: true,
    rightsNote: 'La melodía (1857) es de dominio público y está completa en la tablatura vinculada. La adaptación en español es de autoría popular no confirmada: se muestra solo un fragmento con fines educativos.',
    key: 'C',
    rhythmId: 'marcha',
    bpm: 120,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_jingle_bells',
    youtubeQuery: 'navidad navidad hoy es navidad villancico',
    theoryNote: 'C, F, G7 y D7 (dominante secundario V7/V antes de G7). Toca la melodía completa en la TAB vinculada.',
    progressionLoop: ['C', 'C', 'F', 'C', 'D7', 'G7', 'C'],
    content: `FRAGMENTO (cita)
[C]Navidad, Navidad,
hoy es Navi[C]dad...

ACORDES DEL CORO
[C] [C] [F] [C] [D7] [G7] [C]`
  },

  {
    id: 'col_cantad_cantad',
    title: 'Cantad, Cantad, Cantad',
    author: 'Villancico popular tradicional (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.99)',
    category: 'popular',
    occasion: 'Navidad',
    sourceMethod: 'keyner',
    liturgicalType: 'Villancico · Corrido',
    key: 'D',
    rhythmId: 'marcha',
    keynerRhythmId: 'keyner_corrido',
    bpm: 104,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_cantad_cantad',
    keynerIntro: '32-12 · 12-12-12-12-12-12-10-12-13-15 · 12 · 15-13-12-10-10-10-10-10 · 17-15-14-15 · 12 · 32-12 · 12-12-12-12-12-10-12-13-15 · 12 · 15-13-12-10 · 10-10-10-10 · 17-15-14-15-12 · 10-23 (Cód. numérico)',
    youtubeQuery: 'cantad cantad cantad villancico guitarra acordes',
    theoryNote: 'Corrido en 2/4 con solo dos acordes: RE+ (D, tónica) y 5ª de Re (A7, dominante). Ideal para practicar el cambio D ↔ A7 en "Je...sús". Activa el cifrado "DO+, LA-, 5ª" para ver RE+ y 5RE.',
    progressionLoop: ['D', 'A7', 'D', 'A7', 'D'],
    content: `ESTROFA 1
Can[D]tad, cantad, cantad que la
Nochebuena... ya se lle[A7]gó... ya se
Llegó... ya se [D]llegó... que linda, linda
Noche tan serena... jamás
Se [A7]vio... jamás se, jamás se [D]vio...
[A7]Ja...[D]más. ¿Quién nace en esta [A7]noche,
Noche de a[D]mor?... [A7]Je...[D]sús...
¿Quién llena cielo y tierra
De resp[A7]lan...[D]dor?... [A7]Je...[D]sús...

ESTROFA 2
Je[D]sús, Jesús, encanto de mi vida... que naces [A7]hoy en un pesebre por mi a[D]mor
Tus ojos son luceros que me hechizan... y roban [A7]hoy con tu mirar mi
Cora[D]zón... [A7]Je...[D]sús...
¿Qué pides, Niño A[A7]mado, con tu re[D]ír? [A7]A...[D]mor. ¿Qué pides, Niño a[A7]mado,
Con tu llo[D]rar? [A7]A...[D]mor. A[D]mor, amor, amor, mira Niño Amado... todo mi
[A7]Amor, todo mi amor es para [D]ti, amarte quiero siempre sin medida, ir al
[A7]Edén... ir al Edén y amarte a[D]llí... [A7]sin [D]fin...`
  },

  {
    id: 'col_los_zagales',
    title: 'Los Zagales',
    author: 'Villancico popular tradicional (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.102)',
    category: 'popular',
    occasion: 'Navidad',
    sourceMethod: 'keyner',
    liturgicalType: 'Villancico · Balada',
    key: 'G',
    rhythmId: 'balada_pop',
    keynerRhythmId: 'keyner_balada',
    bpm: 84,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_los_zagales',
    keynerIntro: '23-23-13-13 · 23-23-13-13 · 17-15-15-15-17-15-13 · 23-23-13-13 · 23-23-13-13 · 17-15-15-15-17-15-13 · 110-110-17-17 · 110-110-17-17 · 110-18-18-18-110-18-17 · 110-110-17-17 · 110-110-17-17 · 110-18-18-18-110-18-17 (Cód. numérico)',
    youtubeQuery: 'los zagales y zagalas villancico guitarra acordes',
    theoryNote: 'Balada en Sol Mayor: SOL+ (G), DO+ (C, subdominante) y 5ª de Sol (D7, dominante): I – IV – V7. La intro sube a la cuerda 1, traste 10 (código 110). Activa el cifrado "DO+, LA-, 5ª" para ver SOL+, DO+ y 5SOL.',
    progressionLoop: ['G', 'D7', 'G', 'C', 'G', 'D7', 'G'],
    content: `ESTROFA 1
Los za[G]gales... y zagalas... al [D7]Niño
Vamos a [G]ver, con pitillos... y
Tambores, mos[D7]trándole gran pla[G]cer.
Los zagales... y zagalas... al [D7]Niño
Vamos a [G]ver... con pitillos... y
Tambores, mos[D7]trándole gran pla[G]cer.

ESTROFA 2
¿Por [G]qué tan doliente lloras...?
¿Por [C]qué, mi Niño, por [G]qué...?
Si [C]quieres venir a mi [G]alma...
Ven, que [D7]yo te arrulla[G]ré...

CORO
Los za[G]gales... y zagalas... al [D7]Niño vamos a [G]ver... con pitillos... y tambores,
Mos[D7]trándole gran pla[G]cer... los zagales y zagalas al [D7]Niño vamos a [G]ver...
Con pitillos... y tambores... mos[D7]trándole gran pla[G]cer...

FINAL
En [G]el portal de Belén... hay es[C]trellas, sol y [G]luna... la [C]Virgen y San Jo[G]sé... y
El [D7]Niño Dios, que está en la [G]cuna... los zagales y zagalas... (hasta el final)`
  },

  {
    id: 'col_anton_tiruliruliru',
    title: 'Antón Tiruliruliru',
    author: 'Villancico popular tradicional (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.104)',
    category: 'popular',
    occasion: 'Navidad',
    sourceMethod: 'keyner',
    liturgicalType: 'Villancico · Vals',
    key: 'D',
    rhythmId: 'vals',
    keynerRhythmId: 'keyner_vals',
    bpm: 132,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_anton_tiruliruliru',
    keynerIntro: '15-12 · 12-10-12-13-15 · 12 · 15-13 · 13-12-13-15-12 · 15-12 · 12-10-12-13-15 · 12 · 15-13 · 13-12-13-15-12 · 23-17-17-17-15-15 · 15-13-13-15-12 · 23-17-17-17-15-15 · 15-13-13-15-12 (Cód. numérico)',
    youtubeQuery: 'anton tiruliruliru villancico guitarra acordes',
    theoryNote: 'Vals en Re Mayor con I – IV – V7: RE+ (D), SOL+ (G) y 5ª de Re (A7). La parte "Duérmete Niño chiquito" cambia a tiempo de marcha (2/4). Activa el cifrado "DO+, LA-, 5ª" para ver RE+, SOL+ y 5RE.',
    progressionLoop: ['D', 'A7', 'D', 'G', 'D', 'A7', 'D'],
    content: `ESTRIBILLO
An[D]tón tiruliruliru... an[A7]tón... tiruliru[D]lá...
Antón tiruliruliru... an[A7]tón... tiruliru[D]lá...
Je[G]sús al pe[D]sebre... va[A7]mos a ado[D]rar...
Je[G]sús al pe[D]sebre... va[A7]mos a ado[D]rar...

ESTROFA (EN TIEMPO DE MARCHA)
(En tiempo de marcha)
Duérmete [G]Niño chi[D]quito...
[A7]Que la noche viene
[D]Ya... cierra pron[G]to sus o[D]jitos...
[A7]Que el viento te arrulla[D]rá...
An[D]tón tiruliruliru... an[A7]tón... tiruliru[D]lá...

FINAL
Duérmete [G]Niño chi[D]quito... [A7]que... tu madre vela[D]rá... cierra pron[G]to sus
O[D]jitos... [A7]porque la entristece[D]rás... Antón tiruliruliru... an[A7]tón, tiruliru[D]rá...`
  },

  {
    id: 'col_campanas_de_navidad',
    title: 'Campanas de Navidad',
    author: 'Melodía de «Jingle Bells», J. L. Pierpont (1857) · letra popular (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.108)',
    category: 'popular',
    occasion: 'Navidad',
    sourceMethod: 'keyner',
    liturgicalType: 'Villancico · Marcha',
    key: 'G',
    rhythmId: 'marcha',
    keynerRhythmId: 'keyner_corrido',
    bpm: 120,
    difficulty: 1,
    featured: true,
    linkedTabId: 'tab_keyner_campanas_navidad',
    keynerIntro: '40-40-40-20-32-30-40 · 40-40-40-20-32-30-42 · 42-42-42-21-20-32-23-23-23-10-23-21-32-30 (BIS) (Cód. numérico)',
    youtubeQuery: 'campanas de navidad llego navidad villancico guitarra',
    theoryNote: 'Marcha en Sol Mayor con I – IV – V7: SOL+ (G), DO+ (C) y 5ª de Sol (D7). La intro se toca en los bajos (cuerdas 4 y 3). Activa el cifrado "DO+, LA-, 5ª" para ver SOL+, DO+ y 5SOL.',
    progressionLoop: ['G', 'C', 'G', 'D7', 'G'],
    content: `CORO
Navi[G]dad... Navidad... llegó Navidad...
[C]La alegría en [G]este día... [D7]hay que
Disfru[G]tar... Navidad... Navidad...
Llegó Navidad... [C]la alegría en [G]este
Día... [D7]hay que disfru[G]tar... (BIS)`
  },

  {
    id: 'col_gozos_ven_a_nuestras_almas',
    title: 'Gozos: Ven a Nuestras Almas',
    author: 'Popular tradicional, Novena de Aguinaldos (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.108)',
    category: 'popular',
    occasion: 'Navidad',
    sourceMethod: 'keyner',
    liturgicalType: 'Gozos · Novena · Marcha lenta',
    key: 'Dm',
    rhythmId: 'marcha',
    keynerRhythmId: 'keyner_corrido',
    bpm: 80,
    difficulty: 2,
    featured: true,
    linkedTabId: 'tab_keyner_gozos',
    keynerIntro: 'Entonación: 15 · 11 · 23 (Cód. numérico)',
    youtubeQuery: 'gozos novena ven a nuestras almas guitarra acordes',
    theoryNote: 'Marcha lenta en Re menor: RE- (Dm, tónica), 5ª de Re (A7, dominante) y SOL- (Gm, subdominante menor), precedida de su propia dominante 5ª de Sol (D7): i – V7/iv – iv – i – V7 – i. Activa el cifrado "DO+, LA-, 5ª" para ver RE-, SOL-, 5RE y 5SOL.',
    progressionLoop: ['Dm', 'A7', 'Dm', 'D7', 'Gm', 'Dm', 'A7', 'Dm'],
    content: `ESTRIBILLO
[Dm]Ven... ven... ven... ven a nuestras
[A7]Almas... Jesús, ven, ven... ven, ven...
Ven a nuestras [Dm]almas... Jesús, ven, [D7]ven
A nuestras [Gm]almas... no tardes [Dm]tanto,
No tardes [A7]tanto, Jesús, ven, [Dm]ven.`
  },

  {
    id: 'col_zagalillo',
    title: 'Zagalillo',
    author: 'Villancico popular tradicional (fuente: K. Ramírez Mojica, «Haga Música con la Guitarra», p.109)',
    category: 'popular',
    occasion: 'Navidad',
    sourceMethod: 'keyner',
    liturgicalType: 'Villancico · Vals lento',
    key: 'Em',
    rhythmId: 'vals',
    keynerRhythmId: 'keyner_vals',
    bpm: 84,
    difficulty: 3,
    featured: true,
    linkedTabId: 'tab_keyner_zagalillo',
    keynerIntro: '10-12-13-12-10-24-10-12-17 · 10-12-13-12-10-24-10-13-21 · 15-17-18-18-18-18-17-15-13-17 · 15-13-12 · 12-12-17 · 12-13-10 (BIS) (Cód. numérico)',
    youtubeQuery: 'zagalillo villancico guitarra acordes',
    theoryNote: 'Vals lento en Mi menor con cambio al homónimo Mi Mayor: MI- (Em) y MI+ (E) comparten la 5ª de Mi (B7). La 5ª de La (E7) lleva a LA- (Am) en la parte menor y a LA+ (A) en la mayor. Activa el cifrado "DO+, LA-, 5ª" para ver MI-, MI+, 5MI y 5LA.',
    progressionLoop: ['Em', 'E7', 'Am', 'Em', 'B7', 'Em', 'E', 'B7', 'E', 'E7', 'A', 'E', 'B7', 'E'],
    content: `ESTROFA 1 (Mi menor)
Zaga[Em]lillo del valle venid... pastorcillos
Del [E7]monte lle[Am]gad... la esperanza de
Un Dios prome[Em]tido... ya ven[B7]drá...
Ya vendrá... ya ven[Em]drá... (BIS)

ESTROFA 2 (Mi Mayor)
La espe[E]ranza, la gloria y la [B7]dicha...
La tendremos en Él... ¿quién lo [E]duda...?
Desdichado de a[E7]quel que no a[A]cuda...
Con la [E]fe... que le [B7]debe ani[E]mar... (BIS)

ESTROFA 3 (Mi menor)
Zaga[Em]lillo del valle venid... pastorcillos del [E7]monte lle[Am]gad... la esperanza de
Un Dios prome[Em]tido... ya ven[B7]drá... ya vendrá, ya ven[Em]drá...

ESTROFA 4 (Mi Mayor)
Nace[E]rá en un establo, za[B7]gala... pastorcitos, venid, ado[E]remos... hoy venimos
Y [E7]luego vol[A]vemos... y ma[E]ñana nos [B7]puede sal[E]var... (BIS)`
  }
];

// Cargador asíncrono que fusiona MASTER_SONGS con el catálogo completo extraído de Cancionero Digital
let cachedAllSongs = null;

export async function loadAllSongs() {
  if (cachedAllSongs) return cachedAllSongs;

  let imported = [];
  try {
    const resp = await fetch('./data/cancionero_digital.json');
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data)) {
        imported = data;
      }
    }
  } catch (_) {
    // Fallback silencioso si se abre sin red o aún no existe el archivo externo
  }

  // Deduplicar por título normalizado para priorizar nuestras MASTER_SONGS enriquecidas
  const normalizeTitle = (t) => (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const seen = new Set(MASTER_SONGS.map(s => normalizeTitle(s.title)));

  const merged = [...MASTER_SONGS];
  for (const item of imported) {
    const cleanKey = normalizeTitle(item.title);
    if (!cleanKey || seen.has(cleanKey)) continue;
    seen.add(cleanKey);
    merged.push({
      ...item,
      liturgicalType: item.liturgicalType || item[' liturgicalType'] || 'Alabanza',
      featured: false
    });
  }

  cachedAllSongs = merged;
  return merged;
}

// ==========================================================================
// TEMPORADA DE NAVIDAD
// ==========================================================================
/** Villancicos y cantos de Navidad/Adviento (incluye el cancionero importado). */
export function isChristmasSong(song) {
  return song?.occasion === 'Navidad' || /navidad|adviento/i.test(song?.liturgicalType || '');
}

/** Temporada navideña: del 15 de noviembre al 6 de enero (Novena: 16–24 dic; Reyes: 6 ene). */
export function isChristmasSeason(date = new Date()) {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return (m === 11 && d >= 15) || m === 12 || (m === 1 && d <= 6);
}
