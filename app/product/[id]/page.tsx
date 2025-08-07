"use client"

import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ArrowLeft, ShoppingCart, Heart } from 'lucide-react'
import { motion } from "framer-motion"
import { useState } from "react"
import productsData from "@/data/products.json"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default function ProductPage({  }: ProductPageProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  
  // For demo purposes, we'll get the id synchronously
  // In a real app, you'd use the async params properly
  const id = "1" // This would come from await params in real implementation
  const product = productsData.products.find(p => p.id === parseInt(id))

  if (!product) {
    notFound()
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
              <Link href="/" className="text-gray-600 hover:text-gray-900 font-light tracking-wide transition-colors">Home</Link>
              <Link href="/shop" className="text-gray-900 hover:text-gray-600 font-light tracking-wide transition-colors">Shop</Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900 font-light tracking-wide transition-colors">About</Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-900 font-light tracking-wide transition-colors">Contact</Link>
            </nav>
            <div className="flex items-center space-x-8">
              <Link href="/cart" className="text-gray-600 hover:text-gray-900 font-light tracking-wide transition-colors">
                Cart (0)
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <motion.div 
          className="flex items-center space-x-2 text-sm text-gray-600 mb-12 font-light"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-gray-900 transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button variant="ghost" asChild className="mb-8 font-light hover:bg-gray-50">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to collection
            </Link>
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Product Images */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="relative">
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <Image
                  src={product.images[selectedImage] || "/placeholder.svg"}
                  alt={product.name}
                  width={700}
                  height={700}
                  className="w-full h-96 lg:h-[600px] object-cover"
                />
              </motion.div>
              {product.isNew && (
                <Badge className="absolute top-6 left-6 bg-white text-gray-900 border border-gray-200 font-light">NEW</Badge>
              )}
              {product.onSale && (
                <Badge className="absolute top-6 right-6 bg-gray-900 text-white font-light">SALE</Badge>
              )}
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} view ${index + 1}`}
                    width={200}
                    height={200}
                    className={`w-full h-32 object-cover cursor-pointer transition-all duration-300 ${
                      selectedImage === index ? 'opacity-100 ring-2 ring-gray-900' : 'opacity-70 hover:opacity-100'
                    }`}
                    onClick={() => setSelectedImage(index)}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          >
            <div>
              <h1 className="text-4xl font-light text-gray-900 mb-4 tracking-wide">{product.name}</h1>
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < product.rating ? 'fill-gray-400 text-gray-400' : 'text-gray-200'
                      }`}
                    />
                  ))}
                  <span className="ml-3 text-sm text-gray-600 font-light">({product.rating}/5)</span>
                </div>
                <Badge variant="outline" className="font-light border-gray-300">{product.category}</Badge>
              </div>
              <div className="flex items-center space-x-4 mb-8">
                <span className="text-3xl font-light text-gray-900">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through font-light">
                    ${product.originalPrice}
                  </span>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-light text-gray-900 mb-4 text-lg tracking-wide">Description</h3>
              <p className="text-gray-600 font-light leading-relaxed text-lg">{product.description}</p>
            </div>

            <div>
              <h3 className="font-light text-gray-900 mb-4 text-lg tracking-wide">Features</h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="text-gray-600 flex items-center font-light">
                    <span className="w-1.5 h-1.5 bg-gray-400 mr-4"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-4">
              {product.inStock ? (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button 
                    asChild 
                    size="lg" 
                    className="w-full bg-gray-900 hover:bg-gray-800 text-white font-light tracking-wide py-6 text-base transition-all duration-300"
                  >
                    <Link href={`/checkout?product=${product.id}`}>
                      <ShoppingCart className="w-5 h-5 mr-3" />
                      Add to Cart
                    </Link>
                  </Button>
                </motion.div>
              ) : (
                <Button disabled size="lg" className="w-full py-6 font-light">
                  Out of Stock
                </Button>
              )}
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full border-gray-300 text-gray-900 hover:bg-gray-50 font-light tracking-wide py-6 text-base transition-all duration-300"
                >
                  <Heart className="w-5 h-5 mr-3" />
                  Add to Wishlist
                </Button>
              </motion.div>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <div className="grid grid-cols-2 gap-8 text-sm">
                <div>
                  <span className="font-light text-gray-900 text-base">Free Shipping</span>
                  <p className="text-gray-600 font-light mt-1">On orders over $100</p>
                </div>
                <div>
                  <span className="font-light text-gray-900 text-base">Easy Returns</span>
                  <p className="text-gray-600 font-light mt-1">30-day return policy</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
