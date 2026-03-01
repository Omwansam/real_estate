--- Supabase SQL script to seed initial data (optional)
-- Run this in SQL Editor after creating the schema
-- NOTE: all primary keys are UUIDs. the examples below use
-- uuid_generate_v4() and lookups by unique fields so you don't
-- accidentally try to insert invalid text values.

-- Insert Agents (IDs generated automatically)
INSERT INTO agents (id, name, avatar_url, phone, email, rating, listings, experience) VALUES
  (uuid_generate_v4(), 'Alexandra Monroe', 'https://randomuser.me/api/portraits/women/44.jpg', '+1 (555) 234-5678', 'alex.monroe@luxeestate.com', 4.9, 47, 12),
  (uuid_generate_v4(), 'Marcus Whitfield', 'https://randomuser.me/api/portraits/men/32.jpg', '+1 (555) 345-6789', 'm.whitfield@luxeestate.com', 4.8, 63, 15),
  (uuid_generate_v4(), 'Sofia Castellano', 'https://randomuser.me/api/portraits/women/68.jpg', '+1 (555) 456-7890', 'sofia.c@luxeestate.com', 4.95, 35, 9);

-- Insert Properties (reference agents by e‑mail to get their UUID)
INSERT INTO properties (id, title, address, city, state, price, price_per_sqft, bedrooms, bathrooms, sqft, type, status, description, year_built, pool, garage, is_featured, agent_id, rating, reviews) VALUES
  (uuid_generate_v4(), 'Malibu Oceanfront Villa', '24500 Pacific Coast Highway', 'Malibu', 'CA', 8750000, 2450, 5, 6, 5800, 'Villa', 'For Sale', 'This extraordinary oceanfront villa combines contemporary architecture with the natural beauty of the Pacific.', 2021, true, 4, true, (SELECT id FROM agents WHERE email='alex.monroe@luxeestate.com'), 4.9, 24),
  (uuid_generate_v4(), 'Midtown Manhattan Penthouse', '432 Park Avenue, PH Floor', 'New York', 'NY', 32000000, 8960, 6, 7, 8500, 'Penthouse', 'For Sale', 'Crowning one of Manhattan''s most iconic towers, this full-floor penthouse offers 360-degree views.', 2019, true, 2, true, (SELECT id FROM agents WHERE email='m.whitfield@luxeestate.com'), 5.0, 18),
  (uuid_generate_v4(), 'Beverly Hills Estate', '1175 Coldwater Canyon Drive', 'Beverly Hills', 'CA', 22500000, 3200, 8, 10, 12000, 'Estate', 'For Sale', 'A legendary Beverly Hills compound set on 2.5 manicured acres.', 1965, true, 10, true, (SELECT id FROM agents WHERE email='sofia.c@luxeestate.com'), 4.8, 31),
  (uuid_generate_v4(), 'Miami Beach Penthouse', '2901 Collins Avenue, PH', 'Miami Beach', 'FL', 12800000, 4250, 4, 5, 5600, 'Penthouse', 'For Sale', 'Ultra-luxury penthouse atop Miami Beach''s most coveted building.', 2022, true, 3, false, (SELECT id FROM agents WHERE email='alex.monroe@luxeestate.com'), 4.7, 12),
  (uuid_generate_v4(), 'Aspen Mountain Retreat', '890 Ridge Road', 'Aspen', 'CO', 18900000, 3700, 7, 8, 9200, 'Estate', 'For Sale', 'Perched above Aspen with breathtaking mountain views.', 2020, false, 3, false, (SELECT id FROM agents WHERE email='m.whitfield@luxeestate.com'), 4.9, 19),
  (uuid_generate_v4(), 'Chicago Gold Coast Condo', '1550 N Lake Shore Drive', 'Chicago', 'IL', 4200000, 1800, 3, 3, 3800, 'Condo', 'For Rent', 'Gorgeous lakefront condo on the prestigious Gold Coast.', 2018, true, 2, false, (SELECT id FROM agents WHERE email='sofia.c@luxeestate.com'), 4.6, 8),
  (uuid_generate_v4(), 'Silicon Valley Modern Townhouse', '845 Shorebird Court', 'Palo Alto', 'CA', 6850000, 2450, 4, 4, 3500, 'Townhouse', 'For Sale', 'Ultra-modern townhouse in prestigious Palo Alto.', 2023, false, 2, false, (SELECT id FROM agents WHERE email='alex.monroe@luxeestate.com'), 4.8, 22),
  (uuid_generate_v4(), 'Scottsdale Desert Villa', '7890 Camelback Mountain Road', 'Scottsdale', 'AZ', 5200000, 1850, 5, 6, 4800, 'Villa', 'For Sale', 'Striking contemporary villa in prestigious Scottsdale location.', 2022, true, 3, true, (SELECT id FROM agents WHERE email='m.whitfield@luxeestate.com'), 4.7, 15),
  (uuid_generate_v4(), 'Boston Back Bay Brownstone', '123 Beacon Hill Street', 'Boston', 'MA', 3850000, 2100, 4, 3, 2900, 'Townhouse', 'For Sale', 'Impeccable Federal-era brownstone in coveted Beacon Hill neighborhood.', 1890, false, 2, false, (SELECT id FROM agents WHERE email='sofia.c@luxeestate.com'), 4.9, 20),
  (uuid_generate_v4(), 'Seattle Waterfront Condo', '2500 Alaskan Way', 'Seattle', 'WA', 2800000, 1600, 3, 2, 2200, 'Condo', 'For Sale', 'Prime waterfront condo with direct Puget Sound views.', 2021, false, 1, false, (SELECT id FROM agents WHERE email='alex.monroe@luxeestate.com'), 4.5, 11),
  (uuid_generate_v4(), 'Las Vegas Luxury Penthouse', '3600 Las Vegas Boulevard South', 'Las Vegas', 'NV', 7500000, 2800, 5, 5, 4200, 'Penthouse', 'For Sale', 'Spectacular high-rise penthouse on the Las Vegas Strip.', 2020, true, 3, true, (SELECT id FROM agents WHERE email='m.whitfield@luxeestate.com'), 4.6, 14),
  (uuid_generate_v4(), 'Austin Hill Country Estate', '500 Hidden Valley Road', 'Austin', 'TX', 4950000, 1950, 6, 5, 3700, 'Estate', 'For Sale', 'Stunning contemporary estate nestled in the scenic Hill Country.', 2019, true, 4, false, (SELECT id FROM agents WHERE email='sofia.c@luxeestate.com'), 4.8, 17);

-- Insert Property Images
INSERT INTO property_images (id, property_id, image_url, is_thumbnail, image_order) VALUES
-- Malibu Villa
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800', true, 1),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800', false, 2),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', false, 3),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800', false, 4),
-- Manhattan Penthouse  
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Midtown Manhattan Penthouse'), 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800', true, 1),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Midtown Manhattan Penthouse'), 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800', false, 2),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Midtown Manhattan Penthouse'), 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800', false, 3),
-- Beverly Hills Estate
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Beverly Hills Estate'), 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800', true, 1),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Beverly Hills Estate'), 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800', false, 2),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Beverly Hills Estate'), 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800', false, 3);

-- Insert Amenities
INSERT INTO amenities (id, property_id, name) VALUES
-- Malibu Villa
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'Infinity Pool'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'Home Theater'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'Wine Cellar'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'Smart Home'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'Gym'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Malibu Oceanfront Villa'), 'Sauna'),
-- Manhattan Penthouse
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Midtown Manhattan Penthouse'), 'Private Rooftop'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Midtown Manhattan Penthouse'), 'Concierge'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Midtown Manhattan Penthouse'), 'Spa'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Midtown Manhattan Penthouse'), 'Pool'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Midtown Manhattan Penthouse'), 'Valet Parking'),
-- Beverly Hills Estate
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Beverly Hills Estate'), 'Tennis Court'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Beverly Hills Estate'), 'Ballroom'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Beverly Hills Estate'), 'Screening Room'),
(uuid_generate_v4(), (SELECT id FROM properties WHERE title='Beverly Hills Estate'), 'Guest House');

-- Add indexes for better performance (if not already created)
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_state ON properties(state);
CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(type);
CREATE INDEX IF NOT EXISTS idx_properties_is_featured ON properties(is_featured);
CREATE INDEX IF NOT EXISTS idx_properties_agent_id ON properties(agent_id);
