"use client"

import { useState, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft } from 'lucide-react'
import { motion } from "framer-motion"
import productsData from "@/data/products.json"

// Define the Product type based on the data structure
type Product = {
  id: number
  name: string
  price: number
  originalPrice: number | null
  rating: number
  category: string
  description: string
  features: string[]
  image: string
  images: string[]
  inStock: boolean
  isNew: boolean
  onSale: boolean
}

function CheckoutContent() {
  const searchParams = useSearchParams()
  const productId = searchParams.get('product')
  const [product, setProduct] = useState<Product | null>(null)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    if (productId) {
      const foundProduct = productsData.products.find(p => p.id === parseInt(productId))
      if (foundProduct) {
        setProduct(foundProduct)
      }
    }
  }, [productId])

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-light text-gray-900 mb-6">Product not found</h1>
          <Button asChild variant="outline" className="font-light">
            <Link href="/">Return to Home</Link>
          </Button>
        </div>
      </div>
    )
  }

  const subtotal = product.price * quantity
  const shipping = subtotal > 100 ? 0 : 15
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="text-2xl font-light text-gray-900 tracking-wide">
              Faro
            </Link>
            <div className="text-sm text-gray-600 font-light">
              Secure Checkout
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button variant="ghost" asChild className="mb-8 font-light hover:bg-gray-50">
            <Link href={`/product/${product.id}`}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to product
            </Link>
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-gray-100 shadow-sm">
              <CardHeader className="pb-6">
                <CardTitle className="font-light text-2xl tracking-wide">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-6">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={120}
                    height={120}
                    className="object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-light text-lg tracking-wide">{product.name}</h3>
                    <p className="text-gray-600 font-light">${product.price}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Label htmlFor="quantity" className="font-light">Qty:</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                      className="w-20 border-gray-200 font-light"
                    />
                  </div>
                </div>
                
                <Separator className="bg-gray-100" />
                
                <div className="space-y-3 font-light">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <Separator className="bg-gray-100" />
                  <div className="flex justify-between font-light text-xl">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Checkout Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="border-gray-100 shadow-sm">
              <CardHeader className="pb-6">
                <CardTitle className="font-light text-2xl tracking-wide">Shipping Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName" className="font-light">First Name</Label>
                    <Input id="firstName" placeholder="John" className="border-gray-200 font-light" />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="font-light">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" className="border-gray-200 font-light" />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email" className="font-light">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="border-gray-200 font-light" />
                </div>
                
                <div>
                  <Label htmlFor="address" className="font-light">Address</Label>
                  <Input id="address" placeholder="123 Main St" className="border-gray-200 font-light" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city" className="font-light">City</Label>
                    <Input id="city" placeholder="New York" className="border-gray-200 font-light" />
                  </div>
                  <div>
                    <Label htmlFor="zipCode" className="font-light">ZIP Code</Label>
                    <Input id="zipCode" placeholder="10001" className="border-gray-200 font-light" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mt-6 border-gray-100 shadow-sm">
              <CardHeader className="pb-6">
                <CardTitle className="font-light text-2xl tracking-wide">Payment Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="cardNumber" className="font-light">Card Number</Label>
                  <Input id="cardNumber" placeholder="1234 5678 9012 3456" className="border-gray-200 font-light" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry" className="font-light">Expiry Date</Label>
                    <Input id="expiry" placeholder="MM/YY" className="border-gray-200 font-light" />
                  </div>
                  <div>
                    <Label htmlFor="cvv" className="font-light">CVV</Label>
                    <Input id="cvv" placeholder="123" className="border-gray-200 font-light" />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="cardName" className="font-light">Name on Card</Label>
                  <Input id="cardName" placeholder="John Doe" className="border-gray-200 font-light" />
                </div>
              </CardContent>
            </Card>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button 
                size="lg" 
                className="w-full mt-8 bg-gray-900 hover:bg-gray-800 text-white font-light tracking-wide py-6 text-base transition-all duration-300"
              >
                Complete Order - ${total.toFixed(2)}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-light text-gray-900 mb-6">Loading...</h1>
        </div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  )
}
