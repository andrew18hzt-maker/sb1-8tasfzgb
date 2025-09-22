/*
  # Sample Data for Real Estate Website

  1. Sample Data Inserts
    - Featured listings in Shelbyville, Louisville area
    - Local communities and neighborhoods
    - Blog posts about market insights
    - Client testimonials
*/

-- Insert sample listings
INSERT INTO listings (title, description, price, address, city, zip_code, bedrooms, bathrooms, square_feet, lot_size, year_built, property_type, status, images, featured) VALUES
('Stunning Victorian Home in Historic Shelbyville', 'Beautifully restored Victorian home featuring original hardwood floors, high ceilings, and modern amenities. Perfect blend of historic charm and contemporary comfort.', 485000, '123 Elm Street', 'Shelbyville', '40065', 4, 2.5, 2800, 0.75, 1895, 'single_family', 'for_sale', ARRAY['https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800'], true),

('Luxury New Construction in Frankfort', 'Brand new custom home with premium finishes throughout. Gourmet kitchen, master suite with spa bath, and covered outdoor living area.', 625000, '456 Oak Ridge Drive', 'Frankfort', '40601', 5, 3.5, 3200, 1.2, 2024, 'single_family', 'for_sale', ARRAY['https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800'], true),

('Charming Cottage Near Louisville', 'Cozy cottage-style home with updated kitchen and baths. Large fenced yard perfect for entertaining. Move-in ready!', 295000, '789 Maple Lane', 'Louisville', '40207', 3, 2, 1650, 0.5, 1952, 'single_family', 'for_sale', ARRAY['https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800'], true),

('Executive Home in Exclusive Neighborhood', 'Impressive two-story home on quiet cul-de-sac. Features formal dining, home office, three-car garage, and beautifully landscaped grounds.', 750000, '321 Country Club Drive', 'Shelbyville', '40065', 6, 4, 4100, 2.1, 2018, 'single_family', 'exclusive', ARRAY['https://images.pexels.com/photos/323772/pexels-photo-323772.jpeg?auto=compress&cs=tinysrgb&w=800'], true),

('Sold - Modern Farmhouse Style', 'Recently sold beautiful farmhouse with open floor plan, shiplap accents, and barn doors. Represented both buyer and seller.', 425000, '654 Countryside Road', 'Shelbyville', '40065', 4, 3, 2400, 1.8, 2021, 'single_family', 'sold', ARRAY['https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800'], true),

('Luxury Condo in Downtown Louisville', 'Sophisticated urban living with city views, high-end finishes, and building amenities including fitness center and rooftop terrace.', 395000, '987 Main Street Unit 15B', 'Louisville', '40202', 2, 2, 1450, 0, 2020, 'condo', 'for_sale', ARRAY['https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800'], false);

-- Insert communities
INSERT INTO communities (name, description, image, average_price, city, slug) VALUES
('Historic Shelbyville', 'Charming downtown area featuring beautiful Victorian homes, tree-lined streets, and walkable neighborhoods near shops and restaurants.', 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800', 420000, 'Shelbyville', 'historic-shelbyville'),

('Clear Creek Estates', 'Luxury subdivision with custom homes on large lots. Features community amenities including walking trails and a clubhouse.', 'https://images.pexels.com/photos/323772/pexels-photo-323772.jpeg?auto=compress&cs=tinysrgb&w=800', 685000, 'Shelbyville', 'clear-creek-estates'),

('Frankfort Hills', 'Established neighborhood near the state capital with mature trees and traditional homes. Great schools and family-friendly atmosphere.', 'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800', 350000, 'Frankfort', 'frankfort-hills'),

('Middletown', 'Desirable Louisville suburb known for excellent schools and diverse housing options. Easy commute to downtown Louisville.', 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800', 285000, 'Louisville', 'middletown'),

('Prospect', 'Upscale community in east Jefferson County featuring luxury homes, golf courses, and top-rated schools.', 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=800', 520000, 'Louisville', 'prospect'),

('Oldham County Farms', 'Rural setting with horse farms and large estate properties. Perfect for those seeking privacy and natural beauty.', 'https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800', 890000, 'Shelbyville', 'oldham-county-farms');

-- Insert blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, image, category) VALUES
('Shelbyville KY Real Estate Market Update - January 2025', 'shelbyville-market-update-january-2025', 'The Shelbyville real estate market continues to show strong performance as we enter 2025. Here are the key trends every buyer and seller should know.', 'The Shelbyville, KY real estate market is starting 2025 with continued momentum, though we are seeing some important shifts that both buyers and sellers should understand.

**Market Overview**
Home sales in Shelbyville and surrounding areas remained robust through 2024, with the median home price reaching $425,000 - a 8% increase from the previous year. Despite rising interest rates, demand for quality homes in desirable neighborhoods remains strong.

**For Sellers**
Inventory levels are still below historical norms, giving sellers an advantage. However, homes need to be priced strategically and presented well to attract serious buyers. The days of receiving multiple offers within hours are becoming less common, but well-prepared homes are still selling within 30 days.

**For Buyers** 
While competition has eased compared to the peak pandemic years, buyers still need to be prepared to act quickly on desirable properties. Working with an experienced agent who knows the local market is crucial for navigating negotiations successfully.

**Neighborhood Highlights**
Historic Shelbyville continues to be highly sought after, with Victorian homes commanding premium prices. Clear Creek Estates and other luxury subdivisions are seeing particular strength in the $600,000+ price range.

**Looking Ahead**
I expect the spring market to bring renewed activity as seasonal patterns return to normal. Buyers who have been waiting for more inventory should start their search now to be positioned for the best opportunities.

If you are considering buying or selling in 2025, I would be happy to provide a personalized market analysis for your situation. Contact me today to discuss your real estate goals.', 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800', 'Market Analysis'),

('First-Time Home Buyer Guide: Louisville Area Tips', 'first-time-buyer-guide-louisville-area', 'Buying your first home in the Louisville area? Here is everything you need to know about the process, from pre-approval to closing day.', 'Purchasing your first home is one of life''s biggest milestones, and the Louisville area offers fantastic opportunities for first-time buyers. As someone who has helped dozens of first-time buyers navigate this process, here is my comprehensive guide to success.

**Step 1: Get Pre-Approved**
Before you start looking at homes, get pre-approved for a mortgage. This gives you a clear understanding of your budget and shows sellers you are a serious buyer. I work with several excellent local lenders who specialize in first-time buyer programs.

**Step 2: Understand Your Budget**
Your mortgage payment should be just one part of your housing budget. Factor in property taxes, insurance, utilities, and maintenance costs. In Jefferson County, property taxes average 0.85% of assessed value.

**Step 3: Choose the Right Neighborhood**
The Louisville area offers diverse neighborhoods, each with unique character:
- Middletown: Great schools, family-friendly
- Highlands: Walkable, trendy, close to downtown
- Jeffersontown: Affordable, growing community
- Prospect: Luxury area with top schools

**First-Time Buyer Programs**
Kentucky offers several programs to help first-time buyers:
- Kentucky Housing Corporation loans with down payment assistance
- VA loans for veterans
- USDA rural development loans for qualifying areas

**The Home Search Process**
I recommend starting your search online but working with an experienced agent who can provide insights about neighborhoods, schools, and market conditions you will not find in listings.

**Making an Offer**
In today''s market, competitive offers often include:
- Earnest money of 1-2% of purchase price
- Flexible closing timeline
- Limited contingencies (but always include inspection!)

**Home Inspection**
Never skip the home inspection, even in a competitive market. I can recommend trusted inspectors who will thoroughly evaluate the property and help you make informed decisions.

**Closing Day**
The closing process typically takes 30-45 days. I will guide you through each step, from appraisal to final walkthrough.

Ready to start your home buying journey? Contact me today for a free consultation where we will discuss your goals and create a personalized strategy for finding your perfect home in the Louisville area.', 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800', 'Buyer Tips');

-- Insert testimonials
INSERT INTO testimonials (name, text, rating, property_address, date) VALUES
('Sarah & Mike Johnson', 'Josh helped us find our dream home in Shelbyville. His knowledge of the local market and attention to detail made the entire process smooth and stress-free. We could not be happier with our new home!', 5, '123 Elm Street, Shelbyville', '2024-11-15'),

('Jennifer Williams', 'As a first-time home buyer, I was overwhelmed by the process. Josh took the time to explain everything and was always available to answer my questions. He truly went above and beyond to help me find the perfect starter home.', 5, '789 Maple Lane, Louisville', '2024-10-22'),

('Robert & Linda Davis', 'We had been trying to sell our home for months with another agent. Josh took over and had it under contract within three weeks! His marketing strategy and negotiation skills are exceptional.', 5, '456 Oak Ridge Drive, Frankfort', '2024-12-08');