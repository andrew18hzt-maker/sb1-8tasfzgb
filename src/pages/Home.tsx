import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  HomeIcon, 
  UserGroupIcon, 
  ChatBubbleLeftRightIcon,
  StarIcon,
  TrophyIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';
import SEO from '../components/SEO';
import PropertyCard from '../components/PropertyCard';
import ContactForm from '../components/ContactForm';
import { db } from '../lib/supabase';
import type { Listing, Community, BlogPost, Testimonial } from '../types';

const Home = () => {
  const [featuredListings, setFeaturedListings] = useState<Listing[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featuredData, communitiesData, blogData, testimonialsData] = await Promise.all([
          db.getFeaturedListings(),
          db.getCommunities(),
          db.getBlogPosts(),
          db.getTestimonials()
        ]);

        setFeaturedListings(featuredData || []);
        setCommunities(communitiesData?.slice(0, 6) || []);
        setBlogPosts(blogData?.slice(0, 3) || []);
        setTestimonials(testimonialsData?.slice(0, 3) || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { label: 'Sales in Past 12 Months', value: '21' },
    { label: 'Total Career Sales', value: '81' },
    { label: 'Years of Experience', value: '8' },
    { label: 'Client Satisfaction', value: '100%' }
  ];

  return (
    <>
      <SEO
        title="Luxury Homes in Shelbyville & Louisville Area - Josh Settles Real Estate Agent"
        description="Find your dream home with Josh Settles, premier real estate agent in Shelbyville, KY and Louisville area. Expert local knowledge, 21 sales in past year."
        keywords="Shelbyville KY homes for sale, Louisville area real estate, real estate agent near me, Josh Settles, luxury homes Kentucky"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          "name": "Josh Settles",
          "worksFor": {
            "@type": "RealEstateAgency", 
            "name": "Hinge Realty Group"
          },
          "areaServed": [
            "Shelbyville, KY",
            "Louisville, KY",
            "Frankfort, KY"
          ]
        }}
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
            alt="Beautiful homes in Shelbyville, KY neighborhood"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Luxury Homes in Shelbyville & Surrounding Areas
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 font-light"
          >
            Josh Settles — Local expertise. Trusted results.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/listings"
              className="bg-blue-800 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-900 transition-colors duration-200 inline-flex items-center justify-center"
            >
              View Listings
              <ChevronRightIcon className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="bg-white text-blue-800 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors duration-200 inline-flex items-center justify-center border-2 border-white"
            >
              Book Consultation
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-200 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Homes for Sale in Shelbyville
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover exceptional properties in Kentucky's most desirable neighborhoods. 
              Each home is personally selected for its unique character and prime location.
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden animate-pulse">
                  <div className="h-48 bg-gray-300"></div>
                  <div className="p-6">
                    <div className="h-4 bg-gray-300 rounded mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-2/3 mb-4"></div>
                    <div className="h-20 bg-gray-300 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {featuredListings.slice(0, 6).map((property, index) => (
                  <PropertyCard key={property.id} property={property} index={index} />
                ))}
              </div>
              
              <div className="text-center">
                <Link
                  to="/listings"
                  className="inline-flex items-center bg-blue-800 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-900 transition-colors duration-200"
                >
                  View All Listings
                  <ChevronRightIcon className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Communities Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore Shelbyville & Louisville Area Communities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From historic Shelbyville neighborhoods to modern Louisville suburbs, 
              find the perfect community that matches your lifestyle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {communities.map((community, index) => (
              <motion.div
                key={community.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={community.image}
                  alt={`${community.name} neighborhood`}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {community.name}
                  </h3>
                  <p className="text-gray-600 mb-4">{community.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-800 font-semibold">
                      Avg: ${community.average_price.toLocaleString()}
                    </span>
                    <Link
                      to={`/communities/${community.slug}`}
                      className="text-blue-800 hover:text-blue-900 font-medium flex items-center"
                    >
                      Learn More
                      <ChevronRightIcon className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/communities"
              className="inline-flex items-center bg-blue-800 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-900 transition-colors duration-200"
            >
              View All Communities
              <ChevronRightIcon className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Real Estate Services in Shelbyville, KY
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive real estate services tailored to your needs, backed by years of experience 
              and deep knowledge of the local market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <HomeIcon className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Buyer Services
              </h3>
              <p className="text-gray-600 mb-6">
                Find your perfect home with personalized search assistance, market analysis, 
                and expert negotiation to secure the best deal.
              </p>
              <Link
                to="/services/buyers"
                className="text-blue-800 hover:text-blue-900 font-medium flex items-center justify-center"
              >
                Learn More
                <ChevronRightIcon className="ml-1 h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <TrophyIcon className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Seller Services
              </h3>
              <p className="text-gray-600 mb-6">
                Maximize your home's value with strategic pricing, professional marketing, 
                and proven sales techniques that get results.
              </p>
              <Link
                to="/services/sellers"
                className="text-blue-800 hover:text-blue-900 font-medium flex items-center justify-center"
              >
                Learn More
                <ChevronRightIcon className="ml-1 h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300"
            >
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <UserGroupIcon className="h-8 w-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Consultation
              </h3>
              <p className="text-gray-600 mb-6">
                Get expert advice on market trends, property values, and investment opportunities 
                in the Shelbyville and Louisville areas.
              </p>
              <Link
                to="/contact"
                className="text-blue-800 hover:text-blue-900 font-medium flex items-center justify-center"
              >
                Book Now
                <ChevronRightIcon className="ml-1 h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Client Testimonials
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See what clients say about their experience working with Josh Settles 
              for their real estate needs in Shelbyville and the Louisville area.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg p-6"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`h-5 w-5 ${
                        i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  {testimonial.image && (
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                  )}
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    {testimonial.property_address && (
                      <div className="text-sm text-gray-600">{testimonial.property_address}</div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/testimonials"
              className="inline-flex items-center bg-blue-800 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-900 transition-colors duration-200"
            >
              Read All Reviews
              <ChevronRightIcon className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Market Insights & Real Estate Tips
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed with the latest market trends, home buying tips, and local real estate insights 
              for Shelbyville, Frankfort, and the Louisville area.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <div className="text-sm text-blue-800 font-medium mb-2">{post.category}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">
                      {new Date(post.published_date).toLocaleDateString()}
                    </span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-blue-800 hover:text-blue-900 font-medium flex items-center"
                    >
                      Read More
                      <ChevronRightIcon className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/blog"
              className="inline-flex items-center bg-blue-800 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-900 transition-colors duration-200"
            >
              View All Articles
              <ChevronRightIcon className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Dream Home in Shelbyville?
            </h2>
            <p className="text-xl text-blue-200 max-w-3xl mx-auto">
              Contact Josh Settles today for expert guidance on buying or selling real estate 
              in Shelbyville, KY and the greater Louisville area.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Get In Touch</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <div className="bg-blue-700 rounded-full p-3 mr-4">
                      <HomeIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-semibold">Office Address</div>
                      <div className="text-blue-200">706 Main Street, Shelbyville, KY 40065</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="bg-blue-700 rounded-full p-3 mr-4">
                      <ChatBubbleLeftRightIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-semibold">Phone</div>
                      <a href="tel:+15025550123" className="text-blue-200 hover:text-white">
                        (502) 555-0123
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg p-6">
                <ContactForm className="text-gray-900" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;