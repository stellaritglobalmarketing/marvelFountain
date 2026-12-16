-- PDF product range (December 2026): the 10 products from "Website work - 1.pdf" with their photos.
-- Removes every older product and its photos. Run once in phpMyAdmin -> SQL after the earlier migrations. Safe to re-run.
SET NAMES utf8mb4;
START TRANSACTION;

INSERT INTO categories (slug, name, label, sort_order) VALUES ('custom', 'Custom Solutions', 'Custom', 5) ON DUPLICATE KEY UPDATE name = VALUES(name), label = VALUES(label);
INSERT INTO categories (slug, name, label, sort_order) VALUES ('range', 'Our Fountain Range', 'Fountains', 1) ON DUPLICATE KEY UPDATE name = VALUES(name), label = VALUES(label);

-- Old products go (their photos and specs cascade)
DELETE FROM products WHERE slug NOT IN ('laminar-jet-fountain', 'dry-deck-fountain', 'musical-dancing-fountain', 'laser-show', 'lake-aerator', 'floating-fountain', 'programmable-fountain', 'foam-fountain', 'dome-fountain', 'mist-fountain');

INSERT INTO products (slug, category_id, name, badge, price, short_desc, description, is_active, sort_order) VALUES
('laminar-jet-fountain', (SELECT id FROM categories WHERE slug = 'range'), 'Laminar Jet Fountain', '', NULL, 'Smooth, glass-like LED-lit water arcs with minimal splashing.', 'A beautifully designed fountain that creates a smooth, crystal-clear stream of water flowing in a graceful arc. Its precision-engineered nozzle ensures a uniform, glass-like water effect with minimal splashing. Integrated LED lighting illuminates the water stream, enhancing its beauty and creating a stunning visual display, especially at night. The fountain adds a touch of elegance and sophistication to any water feature with its distinctive and captivating flow.', 1, 1),
('dry-deck-fountain', (SELECT id FROM categories WHERE slug = 'range'), 'Dry Deck Fountain', '', NULL, 'Interactive jets rising straight from the ground, with hidden equipment.', 'A modern and interactive fountain featuring water jets that emerge directly from the ground, creating a dynamic and captivating water display. Designed with concealed fountain equipment beneath the deck, it provides a clean and open surface when the fountain is switched off. Integrated LED lighting enhances the water jets with vibrant illumination, creating an attractive visual effect. The fountain combines elegant water movement with a unique design, making it a striking addition to any landscape.', 1, 2),
('musical-dancing-fountain', (SELECT id FROM categories WHERE slug = 'range'), 'Musical Dancing Fountain', '', NULL, 'Water, light and music moving in perfect sync.', 'A spectacular fountain that combines dynamic water movements, vibrant lighting and music to create an enchanting visual experience. The water jets dance in perfect synchronization with the rhythm and beats of the music, producing a captivating display of changing patterns, heights and formations. With precisely controlled water effects and colourful LED illumination, the fountain transforms any space into a lively and memorable attraction, offering a unique blend of water, light and sound.', 1, 3),
('laser-show', (SELECT id FROM categories WHERE slug = 'range'), 'Laser Show', '', NULL, 'Laser beams and animations projected across the water.', 'A spectacular visual display that combines vibrant laser beams, colourful lighting and synchronized effects to create an immersive experience. Designed to complement musical and dancing fountains, the laser show projects dynamic patterns, shapes and animations across the water surface, enhancing the overall fountain performance. With precise control and stunning visual effects, it transforms the fountain display into a captivating combination of light, water and motion.', 1, 4),
('lake-aerator', (SELECT id FROM categories WHERE slug = 'range'), 'Lake Aerator', '', NULL, 'Oxygenates lakes and ponds with a decorative upward spray.', 'A functional and decorative water feature designed to improve water circulation and oxygenation in lakes, ponds and reservoirs. The aerator creates a beautiful upward water spray, enhancing the appearance of the water body while promoting better oxygen transfer and reducing water stagnation. Its continuous water movement helps support a healthier aquatic environment, while integrated LED lighting creates an attractive illuminated display at night. Combining practical water management with an elegant fountain effect, the lake aerator adds beauty and functionality to natural and artificial water bodies.', 1, 5),
('floating-fountain', (SELECT id FROM categories WHERE slug = 'range'), 'Floating Fountain', '', NULL, 'Floats on lakes and ponds, with powerful jets and lighting.', 'A beautifully designed fountain that floats on the water surface, creating an attractive and dynamic display of water jets. Equipped with powerful pumping systems and specially designed nozzles, it produces impressive water patterns while improving water circulation and oxygenation. Colourful lighting enhances the fountain''s appearance, creating a stunning visual display, especially at night. Its elegant design combines functionality and beauty, making it a striking feature on lakes, ponds and other water bodies.', 1, 6),
('programmable-fountain', (SELECT id FROM categories WHERE slug = 'range'), 'Programmable Fountain', '', NULL, 'Digitally controlled jets with custom patterns and sequences.', 'A dynamic fountain system designed to create stunning water displays through digitally controlled jets and precisely programmed movements. It produces a variety of water patterns, heights and sequences, allowing smooth transitions and synchronized water effects. Combined with colourful lighting and advanced control technology, it creates an impressive visual display with customizable patterns and formations, transforming ordinary water features into captivating attractions.', 1, 7),
('foam-fountain', (SELECT id FROM categories WHERE slug = 'range'), 'Foam Fountain', '', NULL, 'Dense, bubbly white columns of water with colourful lighting.', 'A visually striking fountain that produces a dense, bubbly column of water, creating a beautiful white foamy effect. Specially designed foam nozzles generate a rich and consistent water formation with impressive height and volume. The flowing water creates a lively and captivating display, while colourful lighting enhances its appearance, especially at night. Its elegant water effect adds movement and visual appeal to any fountain installation.', 1, 8),
('dome-fountain', (SELECT id FROM categories WHERE slug = 'range'), 'Dome Fountain', '', NULL, 'Elegant dome-shaped water pattern in a circular formation.', 'A beautifully designed fountain that creates an elegant dome-shaped water pattern, with streams flowing in a circular formation. The water forms a graceful dome, creating a clean and attractive visual effect. Colourful lighting enhances the overall display, adding to its beauty and charm, especially at night.', 1, 9),
('mist-fountain', (SELECT id FROM categories WHERE slug = 'range'), 'Mist Fountain', '', NULL, 'Fine droplets forming a soft, cloud-like mist above the water.', 'A mist fountain creates a beautiful effect by releasing fine water droplets into the air, forming a soft cloud-like mist above the water. The gentle spread of mist adds a unique look to the fountain, creating a calm and refreshing visual display. Colourful lighting enhances the mist, making it even more attractive, especially at night.', 1, 10)
ON DUPLICATE KEY UPDATE category_id = VALUES(category_id), name = VALUES(name), badge = VALUES(badge), price = NULL, short_desc = VALUES(short_desc), description = VALUES(description), is_active = 1, sort_order = VALUES(sort_order);

DELETE i FROM product_images i JOIN products p ON p.id = i.product_id;
INSERT INTO product_images (product_id, url, sort_order)
SELECT p.id, n.url, n.sort_order FROM (
  SELECT 'laminar-jet-fountain' AS slug, '/media/products/laminar-jet-fountain-1.jpg' AS url, 1 AS sort_order
  UNION ALL SELECT 'laminar-jet-fountain', '/media/products/laminar-jet-fountain-2.jpg', 2
  UNION ALL SELECT 'laminar-jet-fountain', '/media/products/laminar-jet-fountain-3.jpg', 3
  UNION ALL SELECT 'dry-deck-fountain', '/media/products/dry-deck-fountain-1.jpg', 1
  UNION ALL SELECT 'dry-deck-fountain', '/media/products/dry-deck-fountain-2.jpg', 2
  UNION ALL SELECT 'musical-dancing-fountain', '/media/products/musical-dancing-fountain-1.jpg', 1
  UNION ALL SELECT 'musical-dancing-fountain', '/media/products/musical-dancing-fountain-2.jpg', 2
  UNION ALL SELECT 'musical-dancing-fountain', '/media/products/musical-dancing-fountain-3.jpg', 3
  UNION ALL SELECT 'musical-dancing-fountain', '/media/products/musical-dancing-fountain-4.jpg', 4
  UNION ALL SELECT 'laser-show', '/media/products/laser-show-1.jpg', 1
  UNION ALL SELECT 'laser-show', '/media/products/laser-show-2.jpg', 2
  UNION ALL SELECT 'laser-show', '/media/products/laser-show-3.jpg', 3
  UNION ALL SELECT 'laser-show', '/media/products/laser-show-4.jpg', 4
  UNION ALL SELECT 'lake-aerator', '/media/products/lake-aerator-1.jpg', 1
  UNION ALL SELECT 'lake-aerator', '/media/products/lake-aerator-2.jpg', 2
  UNION ALL SELECT 'lake-aerator', '/media/products/lake-aerator-3.jpg', 3
  UNION ALL SELECT 'floating-fountain', '/media/products/floating-fountain-1.jpg', 1
  UNION ALL SELECT 'floating-fountain', '/media/products/floating-fountain-2.jpg', 2
  UNION ALL SELECT 'floating-fountain', '/media/products/floating-fountain-3.jpg', 3
  UNION ALL SELECT 'programmable-fountain', '/media/products/programmable-fountain-1.jpg', 1
  UNION ALL SELECT 'programmable-fountain', '/media/products/programmable-fountain-2.jpg', 2
  UNION ALL SELECT 'programmable-fountain', '/media/products/programmable-fountain-3.jpg', 3
  UNION ALL SELECT 'foam-fountain', '/media/products/foam-fountain-1.jpg', 1
  UNION ALL SELECT 'foam-fountain', '/media/products/foam-fountain-2.jpg', 2
  UNION ALL SELECT 'foam-fountain', '/media/products/foam-fountain-3.jpg', 3
  UNION ALL SELECT 'foam-fountain', '/media/products/foam-fountain-4.jpg', 4
  UNION ALL SELECT 'dome-fountain', '/media/products/dome-fountain-1.jpg', 1
  UNION ALL SELECT 'dome-fountain', '/media/products/dome-fountain-2.jpg', 2
  UNION ALL SELECT 'dome-fountain', '/media/products/dome-fountain-3.jpg', 3
  UNION ALL SELECT 'dome-fountain', '/media/products/dome-fountain-4.jpg', 4
  UNION ALL SELECT 'mist-fountain', '/media/products/mist-fountain-1.jpg', 1
  UNION ALL SELECT 'mist-fountain', '/media/products/mist-fountain-2.jpg', 2
  UNION ALL SELECT 'mist-fountain', '/media/products/mist-fountain-3.jpg', 3
) n JOIN products p ON p.slug = n.slug;

DELETE s FROM product_specs s JOIN products p ON p.id = s.product_id;

-- Collection tiles (products page, home page, header menu)
DELETE FROM collections;
INSERT INTO collections (category_id, title, home_title, subtitle, href, image, sort_order, home_order) VALUES
((SELECT id FROM categories WHERE slug = 'custom'), 'Custom Design', NULL, 'Bespoke fountains designed around your space and budget.', '/contact', '/media/products/laminar-jet-fountain-1.jpg', 1, NULL),
((SELECT id FROM categories WHERE slug = 'range'), 'Laminar Jet Fountain', NULL, 'Smooth, glass-like LED-lit water arcs with minimal splashing.', '/products/laminar-jet-fountain', '/media/products/laminar-jet-fountain-1.jpg', 1, 3),
((SELECT id FROM categories WHERE slug = 'custom'), 'Installation & Maintenance', NULL, 'On-site setup, testing and after-sales servicing.', '/contact', '/media/products/programmable-fountain-3.jpg', 2, NULL),
((SELECT id FROM categories WHERE slug = 'range'), 'Dry Deck Fountain', NULL, 'Interactive jets rising straight from the ground, with hidden equipment.', '/products/dry-deck-fountain', '/media/products/dry-deck-fountain-1.jpg', 2, 6),
((SELECT id FROM categories WHERE slug = 'range'), 'Musical Dancing Fountain', NULL, 'Water, light and music moving in perfect sync.', '/products/musical-dancing-fountain', '/media/products/musical-dancing-fountain-1.jpg', 3, 1),
((SELECT id FROM categories WHERE slug = 'range'), 'Laser Show', NULL, 'Laser beams and animations projected across the water.', '/products/laser-show', '/media/products/laser-show-1.jpg', 4, 5),
((SELECT id FROM categories WHERE slug = 'range'), 'Lake Aerator', NULL, 'Oxygenates lakes and ponds with a decorative upward spray.', '/products/lake-aerator', '/media/products/lake-aerator-1.jpg', 5, NULL),
((SELECT id FROM categories WHERE slug = 'range'), 'Floating Fountain', NULL, 'Floats on lakes and ponds, with powerful jets and lighting.', '/products/floating-fountain', '/media/products/floating-fountain-1.jpg', 6, 2),
((SELECT id FROM categories WHERE slug = 'range'), 'Programmable Fountain', NULL, 'Digitally controlled jets with custom patterns and sequences.', '/products/programmable-fountain', '/media/products/programmable-fountain-1.jpg', 7, NULL),
((SELECT id FROM categories WHERE slug = 'range'), 'Foam Fountain', NULL, 'Dense, bubbly white columns of water with colourful lighting.', '/products/foam-fountain', '/media/products/foam-fountain-1.jpg', 8, 4),
((SELECT id FROM categories WHERE slug = 'range'), 'Dome Fountain', NULL, 'Elegant dome-shaped water pattern in a circular formation.', '/products/dome-fountain', '/media/products/dome-fountain-1.jpg', 9, 7),
((SELECT id FROM categories WHERE slug = 'range'), 'Mist Fountain', NULL, 'Fine droplets forming a soft, cloud-like mist above the water.', '/products/mist-fountain', '/media/products/mist-fountain-1.jpg', 10, NULL);

-- Product links in the header and footer
DELETE FROM menu_links WHERE menu IN ('header_products_recommended', 'footer_products');
INSERT INTO menu_links (menu, label, href, sort_order) VALUES
('footer_products', 'Musical Dancing Fountains', '/products/musical-dancing-fountain', 1),
('footer_products', 'Floating Fountains', '/products/floating-fountain', 2),
('footer_products', 'Programmable Fountains', '/products/programmable-fountain', 3),
('footer_products', 'Laminar Jet Fountains', '/products/laminar-jet-fountain', 4),
('footer_products', 'Dry Deck Fountains', '/products/dry-deck-fountain', 5),
('footer_products', 'Dome Fountains', '/products/dome-fountain', 6),
('header_products_recommended', 'Musical Dancing Fountains', '/products/musical-dancing-fountain', 1),
('header_products_recommended', 'Musical Fountains', '/products/musical-dancing-fountain', 2),
('header_products_recommended', 'Floating Fountains', '/products/floating-fountain', 3);

-- Home page hero slider: PDF photos instead of the old garden / entrance / wall slides
DELETE FROM hero_slides;
INSERT INTO hero_slides (eyebrow, title, subtitle, href, video, image, sort_order) VALUES
('Lakes · Ponds', 'Floating Fountains', 'Powerful water jets that float on lakes and ponds, lit up beautifully at night.', '/products/floating-fountain', NULL, '/media/products/floating-fountain-3.jpg', 1),
('Water · Light · Sound', 'Musical Fountains', 'Water jets dancing in perfect sync with music and colourful lighting.', '/products/musical-dancing-fountain', NULL, '/media/products/musical-dancing-fountain-1.jpg', 2),
('Signature Effect', 'Foam Fountains', 'Dense, bubbly white water columns with vibrant lighting.', '/products/foam-fountain', NULL, '/media/products/foam-fountain-1.jpg', 3);

-- Press & Media page removed
DELETE FROM menu_links WHERE href = '/press';
DELETE FROM gallery_categories WHERE name = 'Press & Media';
DELETE FROM settings WHERE k = 'hero_image_press';

COMMIT;
