import { createClient } from '@supabase/supabase-js';
import type { Listing, Community, BlogPost, Testimonial, Lead } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Check if Supabase is properly configured
const isSupabaseConfigured = supabaseUrl && supabaseAnonKey && 
  supabaseUrl !== 'your_supabase_project_url' && 
  supabaseAnonKey !== 'your_supabase_anon_key' &&
  supabaseUrl !== 'https://placeholder.supabase.co' &&
  supabaseAnonKey !== 'placeholder_anon_key' &&
  !supabaseUrl.includes('placeholder') &&
  !supabaseAnonKey.includes('placeholder');

// Mock data for when Supabase is not configured
const mockListings: Listing[] = [
  {
    id: '1',
    title: 'Stunning Victorian Home in Historic Shelbyville',
    description: 'Beautifully restored Victorian home featuring original hardwood floors, high ceilings, and modern amenities. Perfect blend of historic charm and contemporary comfort.',
    price: 485000,
    address: '123 Elm Street',
    city: 'Shelbyville',
    state: 'KY',
    zip_code: '40065',
    bedrooms: 4,
    bathrooms: 2.5,
    square_feet: 2800,
    lot_size: 0.75,
    year_built: 1895,
    property_type: 'single_family',
    status: 'for_sale',
    images: ['https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800'],
    featured: true,
    created_at: '2024-01-15T00:00:00Z',
    updated_at: '2024-01-15T00:00:00Z'
  },
  {
    id: '2',
    title: 'Luxury New Construction in Frankfort',
    description: 'Brand new custom home with premium finishes throughout. Gourmet kitchen, master suite with spa bath, and covered outdoor living area.',
    price: 625000,
    address: '456 Oak Ridge Drive',
    city: 'Frankfort',
    state: 'KY',
    zip_code: '40601',
    bedrooms: 5,
    bathrooms: 3.5,
    square_feet: 3200,
    lot_size: 1.2,
    year_built: 2024,
    property_type: 'single_family',
    status: 'for_sale',
    images: ['https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800'],
    featured: true,
    created_at: '2024-01-10T00:00:00Z',
    updated_at: '2024-01-10T00:00:00Z'
  },
  {
    id: '3',
    title: 'Charming Cottage Near Louisville',
    description: 'Cozy cottage-style home with updated kitchen and baths. Large fenced yard perfect for entertaining. Move-in ready!',
    price: 295000,
    address: '789 Maple Lane',
    city: 'Louisville',
    state: 'KY',
    zip_code: '40207',
    bedrooms: 3,
    bathrooms: 2,
    square_feet: 1650,
    lot_size: 0.5,
    year_built: 1952,
    property_type: 'single_family',
    status: 'for_sale',
    images: ['https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800'],
    featured: true,
    created_at: '2024-01-05T00:00:00Z',
    updated_at: '2024-01-05T00:00:00Z'
  }
];

const mockCommunities: Community[] = [
  {
    id: '1',
    name: 'Historic Shelbyville',
    description: 'Charming downtown area featuring beautiful Victorian homes, tree-lined streets, and walkable neighborhoods near shops and restaurants.',
    image: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800',
    average_price: 420000,
    city: 'Shelbyville',
    slug: 'historic-shelbyville',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Clear Creek Estates',
    description: 'Luxury subdivision with custom homes on large lots. Features community amenities including walking trails and a clubhouse.',
    image: 'https://images.pexels.com/photos/323772/pexels-photo-323772.jpeg?auto=compress&cs=tinysrgb&w=800',
    average_price: 685000,
    city: 'Shelbyville',
    slug: 'clear-creek-estates',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Frankfort Hills',
    description: 'Established neighborhood near the state capital with mature trees and traditional homes. Great schools and family-friendly atmosphere.',
    image: 'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
    average_price: 350000,
    city: 'Frankfort',
    slug: 'frankfort-hills',
    created_at: '2024-01-01T00:00:00Z'
  }
];

const mockBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Shelbyville KY Real Estate Market Update - January 2025',
    slug: 'shelbyville-market-update-january-2025',
    excerpt: 'The Shelbyville real estate market continues to show strong performance as we enter 2025. Here are the key trends every buyer and seller should know.',
    content: 'The Shelbyville, KY real estate market is starting 2025 with continued momentum...',
    image: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Josh Settles',
    published_date: '2025-01-15',
    category: 'Market Analysis',
    created_at: '2025-01-15T00:00:00Z'
  },
  {
    id: '2',
    title: 'First-Time Home Buyer Guide: Louisville Area Tips',
    slug: 'first-time-buyer-guide-louisville-area',
    excerpt: 'Buying your first home in the Louisville area? Here is everything you need to know about the process, from pre-approval to closing day.',
    content: 'Purchasing your first home is one of life\'s biggest milestones...',
    image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=800',
    author: 'Josh Settles',
    published_date: '2025-01-10',
    category: 'Buyer Tips',
    created_at: '2025-01-10T00:00:00Z'
  }
];

const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah & Mike Johnson',
    text: 'Josh helped us find our dream home in Shelbyville. His knowledge of the local market and attention to detail made the entire process smooth and stress-free. We could not be happier with our new home!',
    rating: 5,
    property_address: '123 Elm Street, Shelbyville',
    date: '2024-11-15',
    created_at: '2024-11-15T00:00:00Z'
  },
  {
    id: '2',
    name: 'Jennifer Williams',
    text: 'As a first-time home buyer, I was overwhelmed by the process. Josh took the time to explain everything and was always available to answer my questions. He truly went above and beyond to help me find the perfect starter home.',
    rating: 5,
    property_address: '789 Maple Lane, Louisville',
    date: '2024-10-22',
    created_at: '2024-10-22T00:00:00Z'
  },
  {
    id: '3',
    name: 'Robert & Linda Davis',
    text: 'We had been trying to sell our home for months with another agent. Josh took over and had it under contract within three weeks! His marketing strategy and negotiation skills are exceptional.',
    rating: 5,
    property_address: '456 Oak Ridge Drive, Frankfort',
    date: '2024-12-08',
    created_at: '2024-12-08T00:00:00Z'
  }
];

// Database operations
export const db = {
  // Listings
  getListings: async (filters?: {
    city?: string;
    min_price?: number;
    max_price?: number;
    bedrooms?: number;
    bathrooms?: number;
    status?: string;
  }) => {
    if (!isSupabaseConfigured) {
      // Return filtered mock data
      let filteredListings = [...mockListings];
      
      if (filters) {
        if (filters.city) {
          filteredListings = filteredListings.filter(listing => 
            listing.city.toLowerCase().includes(filters.city!.toLowerCase())
          );
        }
        if (filters.min_price) {
          filteredListings = filteredListings.filter(listing => listing.price >= filters.min_price!);
        }
        if (filters.max_price) {
          filteredListings = filteredListings.filter(listing => listing.price <= filters.max_price!);
        }
        if (filters.bedrooms) {
          filteredListings = filteredListings.filter(listing => listing.bedrooms >= filters.bedrooms!);
        }
        if (filters.bathrooms) {
          filteredListings = filteredListings.filter(listing => listing.bathrooms >= filters.bathrooms!);
        }
        if (filters.status) {
          filteredListings = filteredListings.filter(listing => listing.status === filters.status);
        }
      }
      
      return filteredListings;
    }

    let query = supabase
      .from('listings')
      .select('*')
      .order('created_at', { ascending: false });

    if (filters) {
      if (filters.city) query = query.ilike('city', `%${filters.city}%`);
      if (filters.min_price) query = query.gte('price', filters.min_price);
      if (filters.max_price) query = query.lte('price', filters.max_price);
      if (filters.bedrooms) query = query.gte('bedrooms', filters.bedrooms);
      if (filters.bathrooms) query = query.gte('bathrooms', filters.bathrooms);
      if (filters.status) query = query.eq('status', filters.status);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  getListing: async (id: string) => {
    if (!isSupabaseConfigured) {
      return mockListings.find(listing => listing.id === id) || null;
    }

    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  getFeaturedListings: async () => {
    if (!isSupabaseConfigured) {
      return mockListings.filter(listing => listing.featured);
    }

    const { data, error } = await supabase
      .from('listings')
      .select('*')
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(6);
    
    if (error) throw error;
    return data;
  },

  // Communities
  getCommunities: async () => {
    if (!isSupabaseConfigured) {
      return mockCommunities;
    }

    const { data, error } = await supabase
      .from('communities')
      .select('*')
      .order('name');
    
    if (error) throw error;
    return data;
  },

  getCommunity: async (slug: string) => {
    if (!isSupabaseConfigured) {
      return mockCommunities.find(community => community.slug === slug) || null;
    }

    const { data, error } = await supabase
      .from('communities')
      .select('*')
      .eq('slug', slug)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Blog posts
  getBlogPosts: async () => {
    if (!isSupabaseConfigured) {
      return mockBlogPosts;
    }

    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('published_date', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  getBlogPost: async (slug: string) => {
    if (!isSupabaseConfigured) {
      return mockBlogPosts.find(post => post.slug === slug) || null;
    }

    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Testimonials
  getTestimonials: async () => {
    if (!isSupabaseConfigured) {
      return mockTestimonials;
    }

    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('date', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Leads
  createLead: async (lead: Lead) => {
    if (!isSupabaseConfigured) {
      console.log('Mock lead submission:', lead);
      return [{ ...lead, id: Date.now().toString(), created_at: new Date().toISOString() }];
    }

    const { data, error } = await supabase
      .from('leads')
      .insert([lead])
      .select();
    
    if (error) throw error;
    return data;
  }
};