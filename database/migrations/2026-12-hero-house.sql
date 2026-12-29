-- New first slide on the home page slider
DELETE FROM hero_slides WHERE image = '/media/hero/house-fountain.jpg';
UPDATE hero_slides SET sort_order = sort_order + 1;
INSERT INTO hero_slides (eyebrow, title, subtitle, href, video, image, sort_order) VALUES
('Homes · Hotels · Campuses', 'Architectural Fountains', 'Colourful lit fountains that make every entrance unforgettable.', '/products', NULL, '/media/hero/house-fountain.jpg', 1);

-- Second new slide
DELETE FROM hero_slides WHERE image = '/media/hero/lake-show.jpg';
UPDATE hero_slides SET sort_order = sort_order + 1 WHERE sort_order >= 2;
INSERT INTO hero_slides (eyebrow, title, subtitle, href, video, image, sort_order) VALUES
('Lakes · Parks · Landmarks', 'Lake Fountain Shows', 'Large-scale water shows with choreographed jets and colourful lighting.', '/products/musical-dancing-fountain', NULL, '/media/hero/lake-show.jpg', 2);

-- New photo for the Floating Fountains slide
UPDATE hero_slides SET image = '/media/hero/floating-park.jpg' WHERE title = 'Floating Fountains';

-- Keep only the three new photos (no printed logo)
DELETE FROM hero_slides WHERE image NOT LIKE '/media/hero/%';

-- Video slide, shown first
DELETE FROM hero_slides WHERE video = '/videos/hero-campus.mp4';
UPDATE hero_slides SET sort_order = sort_order + 1;
INSERT INTO hero_slides (eyebrow, title, subtitle, href, video, image, sort_order) VALUES
('Campuses · Institutions', 'Campus Fountains', 'Fountains that welcome visitors at landmark campuses.', '/projects', '/videos/hero-campus.mp4', NULL, 1);

-- Products page banner photo
UPDATE settings SET v = '/media/products/dome-fountain-2.jpg' WHERE k = 'hero_image_products';
