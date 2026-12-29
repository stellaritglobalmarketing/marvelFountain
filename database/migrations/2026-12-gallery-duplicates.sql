-- Remove repeated photos from the Photo Gallery (same fountain, near-identical shots).
-- Only gallery_photos rows; the image files and product photos stay.
DELETE FROM gallery_photos WHERE src IN ('/media/sf2.jpg', '/media/sf3.jpg', '/media/sf4.jpg', '/media/sf8.jpg');
