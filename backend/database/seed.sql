-- ============================================
-- Campus Lost & Found - Sample Seed Data
-- Run after schema.sql
-- ============================================

USE lost_found_db;

-- Sample Users (passwords are bcrypt hashed for "Password123!")
-- Use the register API endpoint for proper password hashing

-- Sample Lost Items
INSERT INTO lost_items (user_id, item_name, category, description, location, date_lost, department, campus, contact_info, status) VALUES
(1, 'Blue Backpack', 'Accessories', 'Blue Nike backpack with laptop compartment and white zipper', 'Library 2nd Floor', '2024-03-10', 'Computer Science', 'Main Campus', 'admin@campus.edu', 'pending'),
(1, 'iPhone 15 Pro', 'Electronics', 'Space black iPhone 15 Pro with clear case', 'Cafeteria Building A', '2024-03-12', 'Engineering', 'Main Campus', 'admin@campus.edu', 'pending'),
(1, 'Student ID Card', 'Documents', 'University student ID card with name John Smith', 'Parking Lot B', '2024-03-14', 'Business', 'Main Campus', 'admin@campus.edu', 'pending');

-- Sample Found Items
INSERT INTO found_items (user_id, item_name, category, description, location, date_found, department, campus, finder_info, status) VALUES
(1, 'Black Wallet', 'Accessories', 'Black leather wallet with some cash and cards inside', 'Main Library Entrance', '2024-03-11', 'General', 'Main Campus', 'Found by security guard', 'pending'),
(1, 'Silver Watch', 'Accessories', 'Silver analog watch with brown leather strap', 'Gymnasium', '2024-03-13', 'Athletics', 'Main Campus', 'Found after basketball game', 'pending'),
(1, 'Textbook - Calculus', 'Books', 'Calculus Early Transcendentals 8th Edition', 'Room 204 Science Building', '2024-03-15', 'Mathematics', 'Main Campus', 'Left on desk after class', 'pending');

-- Sample Notifications
INSERT INTO notifications (user_id, title, message, is_read) VALUES
(1, 'Welcome to Campus Lost & Found', 'Thank you for joining our platform. Start by reporting lost or found items!', FALSE),
(1, 'System Update', 'New smart matching feature is now available for better item matching.', FALSE);
