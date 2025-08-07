"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star } from 'lucide-react'
import { motion, easeOut } from "framer-motion"
import productsData from "@/data/products.json"

export default function HomePage() {
  const products = productsData.products

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut
      }
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="text-2xl font-light text-gray-900 tracking-wide">
              Faro
            </Link>
            <nav className="hidden md:flex space-x-12">
              <Link href="/" className="text-gray-900 hover:text-gray-600 font-light tracking-wide transition-colors">Home</Link>
              <Link href="/shop" className="text-gray-600 hover:text-gray-900 font-light tracking-wide transition-colors">Shop</Link>
            </nav>
            <div className="flex items-center space-x-8">
              <Link href="/cart" className="text-gray-600 hover:text-gray-900 font-light tracking-wide transition-colors">
                Cart (0)
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="text-6xl lg:text-7xl font-light text-gray-900 mb-8 leading-tight">
                Altos faroles
              </h1>
              <p className="text-xl text-gray-600 mb-12 max-w-lg font-light leading-relaxed">
                Berretin va, berreting viene. Altas lamparas para que empieces a ser un poquito mas cool de una vez.
              </p>
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 px-8 py-6 text-base font-light tracking-wide"
              >
                <Link href="#products">See the collection</Link>
              </Button>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <div className="grid grid-cols-3 gap-6">
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src="/lamp1.jpeg"
                    alt="Blue pendant lamp"
                    width={250}
                    height={400}
                    className="w-full h-80 object-cover"
                  />
                </motion.div>
                <motion.div
                  className="mt-12"
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src="/lamp2.jpeg"
                    alt="White pendant lamp"
                    width={250}
                    height={400}
                    className="w-full h-80 object-cover"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <Image
                    src="/lamp3.jpeg"
                    alt="Black pendant lamp"
                    width={250}
                    height={400}
                    className="w-full h-80 object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-light text-gray-900 mb-6">Our Collection</h2>
            <p className="text-xl text-gray-600 font-light">Si no la pones con estas te devolvemos la plata</p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {products.map((product) => (
              <motion.div 
                key={product.id} 
                className="bg-white shadow-sm hover:shadow-lg transition-all duration-500 group"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <Link href={`/product/${product.id}`}>
                  <div className="relative overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={400}
                      height={500}
                      className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {product.isNew && (
                      <Badge className="absolute top-4 left-4 bg-white text-gray-900 border border-gray-200 font-light">NEW</Badge>
                    )}
                    {product.onSale && (
                      <Badge className="absolute top-4 right-4 bg-gray-900 text-white font-light">SALE</Badge>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="font-light text-gray-900 mb-3 text-lg tracking-wide">{product.name}</h3>
                    <div className="flex items-center mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < product.rating ? 'fill-gray-400 text-gray-400' : 'text-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="font-light text-gray-900 text-lg">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-400 line-through font-light">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    {!product.inStock && (
                      <p className="text-sm text-gray-500 mt-2 font-light">Out of stock</p>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-2xl font-light mb-6 tracking-wide">Faro</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                Premium designer lamps for modern living spaces.
              </p>
            </div>
            <div>
              <h4 className="font-light mb-6 text-lg tracking-wide">Shop</h4>
              <ul className="space-y-3 text-gray-400 font-light">
                <li><Link href="/shop" className="hover:text-white transition-colors">All Products</Link></li>
                <li><Link href="/shop?category=pendant" className="hover:text-white transition-colors">Pendant Lights</Link></li>
                <li><Link href="/shop?category=track" className="hover:text-white transition-colors">Track Lights</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-light mb-6 text-lg tracking-wide">Support</h4>
              <ul className="space-y-3 text-gray-400 font-light">
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping Info</Link></li>
                <li><Link href="/returns" className="hover:text-white transition-colors">Returns</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-light mb-6 text-lg tracking-wide">Connect</h4>
              <ul className="space-y-3 text-gray-400 font-light">
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pinterest</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Newsletter</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 font-light">
            <p>&copy; 2024 Faro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
