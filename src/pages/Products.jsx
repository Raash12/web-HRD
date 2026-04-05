import React, { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';

// Local images mix to ensure robustness alongside Unsplash URLs
import frame1 from '../assets/frame1.jpg';
import frame2 from '../assets/frame2.jpg';
import frame3 from '../assets/frame3.jpg';
import frame4 from '../assets/frame4.jpg';

const products = [
  { id: 1, name: "Classic Black Frame", price: "20.00", category: "Men", badge: "Best Seller", desc: "A timeless black acetate frame suitable for any professional or casual environment.", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80" },
  { id: 2, name: "Modern Clear Acetate", price: "25.00", category: "Women", badge: "New", desc: "Minimalist transparent frames that complement any skin tone and outfit effortlessly.", image: "https://images.unsplash.com/photo-1584968853755-fa349bcbd6c8?auto=format&fit=crop&w=600&q=80" },
  { id: 3, name: "Kids Colorful Flex", price: "15.00", category: "Kids", badge: null, desc: "Ultra-durable, highly flexible and colorful glasses designed specifically for active kids.", image: "https://images.unsplash.com/photo-1508344928928-7137b29de216?auto=format&fit=crop&w=600&q=80" },
  { id: 4, name: "Gold Luxury Aviator", price: "35.00", category: "Luxury", badge: "Premium", desc: "18k gold-plated frames offering supreme durability and a luxurious elite classic aesthetic.", image: "https://images.unsplash.com/photo-1595642527925-4d41cb781653?auto=format&fit=crop&w=600&q=80" },
  
  { id: 5, name: "Round Vintage Spectacles", price: "22.00", category: "Men", badge: null, desc: "Classic round frames inspired by vintage academic aesthetics, modernized for today's comfort.", image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80" },
  { id: 6, name: "Cat Eye Fashion", price: "28.00", category: "Women", badge: "Trending", desc: "Elegant cat-eye frames that add a touch of sharp glamour and confidence to your daily look.", image: "https://images.unsplash.com/photo-1589642380614-4a8c66e9ba95?auto=format&fit=crop&w=600&q=80" },
  { id: 7, name: "Sport Shield Active", price: "30.00", category: "Men", badge: "New", desc: "Wrap-around aerodynamic frames engineered for high-movement sports and outdoor activities.", image: "https://images.unsplash.com/photo-1572631382901-cece0624c478?auto=format&fit=crop&w=600&q=80" },
  { id: 8, name: "Titanium Elite Rectangle", price: "32.00", category: "Luxury", badge: null, desc: "Sleek and incredibly light titanium frames providing a commanding structural profile.", image: "https://images.unsplash.com/photo-1625591342279-d5a2789182a4?auto=format&fit=crop&w=600&q=80" },

  { id: 9, name: "Blue Light Blockers", price: "18.00", category: "Men", badge: "Essential", desc: "Protective computer glasses that block harmful blue light during long screen sessions.", image: frame1 },
  { id: 10, name: "Slim Wire Round", price: "24.00", category: "Women", badge: null, desc: "Delicate wireframe glasses providing an exceptionally understated, highly intelligent profile.", image: frame2 },
  { id: 11, name: "Kids Sport Goggles", price: "19.00", category: "Kids", badge: "Best Seller", desc: "Impact-resistant frames with a secure wrapping strap for children in intense athletics.", image: frame3 },
  { id: 12, name: "Diamond Encrusted Edge", price: "35.00", category: "Luxury", badge: "Premium", desc: "Absolute luxury frames featuring subtle diamond-cut shimmering accents on the temple hinges.", image: frame4 },

  { id: 13, name: "Oversized Square", price: "26.00", category: "Women", badge: null, desc: "A bold, oversized geometric frame that guarantees you stand out clearly in any crowd.", image: "https://images.unsplash.com/photo-1555505019-8c3f1c4abe58?auto=format&fit=crop&w=600&q=80" },
  { id: 14, name: "Minimalist Half-Rim", price: "21.00", category: "Men", badge: "Classic", desc: "Half-rimmed glasses offering a brilliantly lightweight feel without sacrificing structural integrity.", image: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=600&q=80" },
  { id: 15, name: "Tortoiseshell Classic", price: "27.00", category: "Women", badge: "Trending", desc: "The iconic tortoiseshell pattern meticulously merged into a perfectly balanced rounded-square frame.", image: "https://images.unsplash.com/photo-1614715838608-ae31d683707c?auto=format&fit=crop&w=600&q=80" },
  { id: 16, name: "Platinum Executive", price: "34.00", category: "Luxury", badge: "Premium", desc: "A stunning masterpiece of optical crafting made with highly specialized platinum-grade alloys.", image: "https://images.unsplash.com/photo-1621868352599-4d87da120d57?auto=format&fit=crop&w=600&q=80" },

  { id: 17, name: "Kids Light Blue Flex", price: "16.00", category: "Kids", badge: null, desc: "Soft blue ultra-flexible frames meticulously tailored perfectly for smaller facial structures.", image: frame3 },
  { id: 18, name: "Everyday Reading Glasses", price: "15.00", category: "Men", badge: null, desc: "Highly durable and simple reading frames designed for perfectly comfortable extended reading.", image: frame1 },
  { id: 19, name: "Rose Gold Elegance", price: "29.00", category: "Women", badge: "New", desc: "Beautiful rose-gold wireframes that sit delicately and look phenomenally modern on the face.", image: frame2 },
  { id: 20, name: "Signature Black Luxury", price: "35.00", category: "Luxury", badge: "Best Seller", desc: "Our signature luxury thick black frame crafted entirely from the absolute highest grade Italian acetate.", image: frame4 },
  
  { id: 21, name: "Geometric Octagon", price: "23.00", category: "Women", badge: null, desc: "Uniquely shaped octagonal frames for the exceptionally daring and highly fashionable individual.", image: frame2 },
  { id: 22, name: "Silver Aviator Optics", price: "31.00", category: "Men", badge: "Premium", desc: "A sleek silver finish on the classic aviator teardrop design perfectly optimized for everyday prescription lenses.", image: frame1 },
  { id: 23, name: "Kids Pink Transparent", price: "17.00", category: "Kids", badge: null, desc: "Fun, bright, and translucent pink glasses kids absolutely love to put on every morning.", image: frame3 },
  { id: 24, name: "Carbon Fiber Ultra", price: "35.00", category: "Luxury", badge: "Premium", desc: "Constructed entirely from premium carbon fiber, achieving completely weightless unbreakable durability.", image: frame4 },
];

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const categories = ['All', 'Men', 'Women', 'Kids', 'Luxury'];

  return (
    <div className="flex flex-col w-full pb-32 bg-white">
      
      <section className="bg-slate-50 py-16 md:py-24 border-b border-slate-200 text-center relative shadow-sm">
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 text-[#1e3a8a]">Optical Frames Collection</h1>
          <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-bold max-w-2xl mx-auto">
            Meticulously crafted optical frames combining enduring comfort, durability, and unmatched minimal style.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-7xl pt-12 md:pt-16">
        <Tabs defaultValue="All" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="bg-slate-50 border border-slate-200 shadow-sm rounded-2xl p-1.5 overflow-x-auto flex-nowrap w-full md:w-auto justify-start md:justify-center no-scrollbar">
               {categories.map((cat) => (
                  <TabsTrigger 
                    key={cat} 
                    value={cat} 
                    className="data-[state=active]:bg-[#1e3a8a] data-[state=active]:text-white data-[state=active]:shadow-md rounded-xl text-slate-600 font-bold px-8 transition-colors"
                  >
                    {cat}
                  </TabsTrigger>
               ))}
            </TabsList>
          </div>

          {categories.map((cat) => (
            <TabsContent key={cat} value={cat}>
              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                <AnimatePresence>
                  {(cat === 'All' ? products : products.filter(p => p.category === cat)).map((product, index) => (
                    <motion.div 
                      key={product.id} 
                      layout 
                      initial={{ opacity: 0, scale: 0.95, y: 20 }} 
                      animate={{ opacity: 1, scale: 1, y: 0 }} 
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: (index % 4) * 0.05 }}
                      className="h-full block"
                    >
                      <ProductCard product={product} onClick={setSelectedProduct} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Extracted Product Modal */}
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
