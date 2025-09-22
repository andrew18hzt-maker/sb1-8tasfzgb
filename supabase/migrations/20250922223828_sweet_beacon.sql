/*
  # Real Estate Website Database Schema

  1. New Tables
    - `listings`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `price` (bigint)
      - `address` (text)
      - `city` (text)
      - `state` (text)
      - `zip_code` (text)
      - `bedrooms` (integer)
      - `bathrooms` (numeric)
      - `square_feet` (integer)
      - `lot_size` (numeric, optional)
      - `year_built` (integer)
      - `property_type` (text)
      - `status` (text)
      - `images` (text array)
      - `mls_number` (text, optional)
      - `featured` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `communities`
      - `id` (uuid, primary key)
      - `name` (text)
      - `description` (text)
      - `image` (text)
      - `average_price` (bigint)
      - `city` (text)
      - `slug` (text, unique)
      - `created_at` (timestamp)

    - `blog_posts`
      - `id` (uuid, primary key)
      - `title` (text)
      - `slug` (text, unique)
      - `excerpt` (text)
      - `content` (text)
      - `image` (text)
      - `author` (text)
      - `published_date` (date)
      - `category` (text)
      - `created_at` (timestamp)

    - `testimonials`
      - `id` (uuid, primary key)
      - `name` (text)
      - `text` (text)
      - `rating` (integer)
      - `image` (text, optional)
      - `property_address` (text, optional)
      - `date` (date)
      - `created_at` (timestamp)

    - `leads`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `phone` (text)
      - `property_id` (uuid, optional, foreign key)
      - `message` (text)
      - `utm_source` (text, optional)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access on listings, communities, blog_posts, testimonials
    - Add policies for authenticated insert on leads
*/

-- Create listings table
CREATE TABLE IF NOT EXISTS listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  price bigint NOT NULL,
  address text NOT NULL,
  city text NOT NULL,
  state text NOT NULL DEFAULT 'KY',
  zip_code text NOT NULL,
  bedrooms integer NOT NULL,
  bathrooms numeric(3,1) NOT NULL,
  square_feet integer NOT NULL,
  lot_size numeric(10,2),
  year_built integer NOT NULL,
  property_type text NOT NULL CHECK (property_type IN ('single_family', 'condo', 'townhouse', 'multi_family')),
  status text NOT NULL CHECK (status IN ('for_sale', 'sold', 'exclusive')) DEFAULT 'for_sale',
  images text[] NOT NULL DEFAULT '{}',
  mls_number text,
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create communities table
CREATE TABLE IF NOT EXISTS communities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  image text NOT NULL,
  average_price bigint NOT NULL,
  city text NOT NULL,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  image text NOT NULL,
  author text NOT NULL DEFAULT 'Josh Settles',
  published_date date NOT NULL DEFAULT CURRENT_DATE,
  category text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  text text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5) DEFAULT 5,
  image text,
  property_address text,
  date date NOT NULL DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now()
);

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  property_id uuid REFERENCES listings(id),
  message text NOT NULL,
  utm_source text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE communities ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public can read listings"
  ON listings
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read communities"
  ON communities
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read blog posts"
  ON blog_posts
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public can read testimonials"
  ON testimonials
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Create policy for lead submissions
CREATE POLICY "Anyone can insert leads"
  ON leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_listings_city ON listings(city);
CREATE INDEX IF NOT EXISTS idx_listings_status ON listings(status);
CREATE INDEX IF NOT EXISTS idx_listings_price ON listings(price);
CREATE INDEX IF NOT EXISTS idx_listings_featured ON listings(featured);
CREATE INDEX IF NOT EXISTS idx_communities_slug ON communities(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);