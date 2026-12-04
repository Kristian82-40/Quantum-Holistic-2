-- 4-dic-2026 · Diseño web v2: fotos de Grok de Kristian por ID (docs/diseno-web-4-dic/ENCARGO.md §2-3).
-- Solo INSERT/UPDATE en plants. No borra nada, no toca categoria, fichas, publicada ni ficha_verificada.
-- Plantas nuevas: categoria NULL (la elige Kristian), fichas vacías, publicada=false.
-- Deshacer: ver el bloque «VUELTA ATRÁS» al final (comentado).

-- 1) Plantas que ya tienen grok_id: solo cambia la foto.
update plants set image_cientifica_url = '/images/plants/grok/aloe-vera-id2.jpg', updated_at = now() where grok_id = 2 and slug = 'aloe-vera';
update plants set image_cientifica_url = '/images/plants/grok/bardana-id5.jpg', updated_at = now() where grok_id = 5 and slug = 'bardana';
update plants set image_cientifica_url = '/images/plants/grok/calendula-id7.jpg', updated_at = now() where grok_id = 7 and slug = 'calendula';
update plants set image_cientifica_url = '/images/plants/grok/cardo-mariano-id8.jpg', updated_at = now() where grok_id = 8 and slug = 'cardo-mariano';
update plants set image_cientifica_url = '/images/plants/grok/castano-de-indias-id9.jpg', updated_at = now() where grok_id = 9 and slug = 'castano-de-indias';
update plants set image_cientifica_url = '/images/plants/grok/cola-de-caballo-id10.jpg', updated_at = now() where grok_id = 10 and slug = 'cola-de-caballo';
update plants set image_cientifica_url = '/images/plants/grok/diente-de-leon-id11.jpg', updated_at = now() where grok_id = 11 and slug = 'diente-de-leon';
update plants set image_cientifica_url = '/images/plants/grok/equinacea-id12.jpg', updated_at = now() where grok_id = 12 and slug = 'equinacea';
update plants set image_cientifica_url = '/images/plants/grok/ganoderma-id16.jpg', updated_at = now() where grok_id = 16 and slug = 'ganoderma';
update plants set image_cientifica_url = '/images/plants/grok/ginkgo-id17.jpg', updated_at = now() where grok_id = 17 and slug = 'ginkgo';
update plants set image_cientifica_url = '/images/plants/grok/gordolobo-id19.jpg', updated_at = now() where grok_id = 19 and slug = 'gordolobo';
update plants set image_cientifica_url = '/images/plants/grok/hamamelis-id20.jpg', updated_at = now() where grok_id = 20 and slug = 'hamamelis';
update plants set image_cientifica_url = '/images/plants/grok/lavanda-id23.jpg', updated_at = now() where grok_id = 23 and slug = 'lavanda';
update plants set image_cientifica_url = '/images/plants/grok/llantan-id24.jpg', updated_at = now() where grok_id = 24 and slug = 'llantan';
update plants set image_cientifica_url = '/images/plants/grok/manzanilla-id26.jpg', updated_at = now() where grok_id = 26 and slug = 'manzanilla';
update plants set image_cientifica_url = '/images/plants/grok/muerdago-id29.jpg', updated_at = now() where grok_id = 29 and slug = 'muerdago';
update plants set image_cientifica_url = '/images/plants/grok/olivo-id30.jpg', updated_at = now() where grok_id = 30 and slug = 'olivo';
update plants set image_cientifica_url = '/images/plants/grok/salvia-id37.jpg', updated_at = now() where grok_id = 37 and slug = 'salvia';
update plants set image_cientifica_url = '/images/plants/grok/sauco-id38.jpg', updated_at = now() where grok_id = 38 and slug = 'sauco';
update plants set image_cientifica_url = '/images/plants/grok/tulsi-id42.jpg', updated_at = now() where grok_id = 42 and slug = 'tulsi';
update plants set image_cientifica_url = '/images/plants/grok/brahmi-id50.jpg', updated_at = now() where grok_id = 50 and slug = 'brahmi';

-- 2) Plantas sin grok_id que coinciden por nombre latino exacto: se rellena grok_id y la foto.
update plants set grok_id = 3, image_cientifica_url = '/images/plants/grok/arnica-id3.jpg', updated_at = now() where slug = 'arnica' and nombre_latino = 'Arnica montana' and grok_id is null;
update plants set grok_id = 6, image_cientifica_url = '/images/plants/grok/boldo-id6.jpg', updated_at = now() where slug = 'boldo' and nombre_latino = 'Peumus boldus' and grok_id is null;
update plants set grok_id = 18, image_cientifica_url = '/images/plants/grok/ginseng-id18.jpg', updated_at = now() where slug = 'ginseng' and nombre_latino = 'Panax ginseng' and grok_id is null;
update plants set grok_id = 22, image_cientifica_url = '/images/plants/grok/jengibre-id22.jpg', updated_at = now() where slug = 'jengibre' and nombre_latino = 'Zingiber officinale' and grok_id is null;
update plants set grok_id = 40, image_cientifica_url = '/images/plants/grok/tomillo-id40.jpg', updated_at = now() where slug = 'tomillo' and nombre_latino = 'Thymus vulgaris' and grok_id is null;
update plants set grok_id = 41, image_cientifica_url = '/images/plants/grok/tribulus-id41.jpg', updated_at = now() where slug = 'tribulus' and nombre_latino = 'Tribulus terrestris' and grok_id is null;
update plants set grok_id = 44, image_cientifica_url = '/images/plants/grok/valeriana-id44.jpg', updated_at = now() where slug = 'valeriana' and nombre_latino = 'Valeriana officinalis' and grok_id is null;

-- 3) Plantas de la carpeta que no existen en plants (ids 62 en adelante; el máximo hoy es 61).
insert into plants (id, grok_id, slug, nombre_es, nombre_latino, image_cientifica_url) values
  (62, 13, 'eleuterococo', 'Eleuterococo', 'Eleutherococcus senticosus', '/images/plants/grok/eleuterococo-id13.jpg'),
  (63, 14, 'eucalipto', 'Eucalipto', 'Eucalyptus globulus', '/images/plants/grok/eucalipto-id14.jpg'),
  (64, 15, 'frambuesa', 'Frambuesa', 'Rubus idaeus', '/images/plants/grok/frambuesa-id15.jpg'),
  (65, 21, 'hiperico', 'Hipérico (Hierba de San Juan)', 'Hypericum perforatum', '/images/plants/grok/hiperico-id21.jpg'),
  (66, 25, 'malva', 'Malva', 'Malva sylvestris', '/images/plants/grok/malva-id25.jpg'),
  (67, 27, 'melisa', 'Melisa', 'Melissa officinalis', '/images/plants/grok/melisa-id27.jpg'),
  (68, 28, 'menta', 'Menta', 'Mentha spicata', '/images/plants/grok/menta-id28.jpg'),
  (69, 31, 'pasiflora', 'Pasiflora', 'Passiflora incarnata', '/images/plants/grok/pasiflora-id31.jpg'),
  (70, 32, 'pensamiento', 'Pensamiento', 'Viola tricolor', '/images/plants/grok/pensamiento-id32.jpg'),
  (71, 33, 'pino-silvestre', 'Pino Silvestre', 'Pinus sylvestris', '/images/plants/grok/pino-silvestre-id33.jpg'),
  (72, 34, 'rabo-de-gato', 'Rabo de Gato', 'Sideritis scardica', '/images/plants/grok/rabo-de-gato-id34.jpg'),
  (73, 35, 'regaliz', 'Regaliz', 'Glycyrrhiza glabra', '/images/plants/grok/regaliz-id35.jpg'),
  (74, 36, 'romero', 'Romero', 'Rosmarinus officinalis', '/images/plants/grok/romero-id36.jpg'),
  (75, 39, 'tila', 'Tila (Tilo)', 'Tilia cordata', '/images/plants/grok/tila-id39.jpg'),
  (76, 43, 'una-de-gato', 'Uña de Gato', 'Uncaria tomentosa', '/images/plants/grok/una-de-gato-id43.jpg'),
  (77, 45, 'verbena', 'Verbena', 'Verbena officinalis', '/images/plants/grok/verbena-id45.jpg'),
  (78, 46, 'vid-roja', 'Vid Roja', 'Vitis vinifera', '/images/plants/grok/vid-roja-id46.jpg'),
  (79, 47, 'yacon', 'Yacón', 'Smallanthus sonchifolius', '/images/plants/grok/yacon-id47.jpg'),
  (80, 48, 'yerba-mate', 'Yerba Mate', 'Ilex paraguariensis', '/images/plants/grok/yerba-mate-id48.jpg'),
  (81, 51, 'zarzaparrilla', 'Zarzaparrilla', '', '/images/plants/grok/zarzaparrilla-id51.jpg'); -- sin latín hasta que Kristian confirme (¿Smilax aspera?)


-- VUELTA ATRÁS (no se ejecuta). Las URL anteriores están en el PR, en la tabla del informe.
-- delete from plants where id between 62 and 81 and grok_id is not null and publicada = false;
-- update plants set grok_id = null where slug in ('arnica','boldo','ginseng','jengibre','tomillo','tribulus','valeriana');
-- y para cada slug: update plants set image_cientifica_url = '<URL anterior>' where slug = '<slug>';
