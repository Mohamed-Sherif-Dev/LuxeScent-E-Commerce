import React from 'react'
import { useLocation , Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const OrderSuccess = () => {
  const {state } = useLocation();
  const {orderInfo , cartItems , total} = state || {};

  return (
    <div className='pt-32 pb-20 text-white px-6 max-w-4xl mx-auto text-center'>
      <motion.div
      initial={{scale: 0.6 , opacity:0}}
      animate={{scale: 1 , opacity: 1}}
      className='bg-black/30 border border-white/10 p-10 rounded-xl'
      >
        <h1 className="text-4xl font-bold text-yellow-300 mb-4">
          Order Placed Successfully 🎉
        </h1>

        <p className="text-gray-300 mb-6">
          Thank you {orderInfo?.name} for your purchase! Your order has been successfully placed.
        </p>

        <h2 className="text-2xl font-semibold mb-4">
          Order Summary
        </h2>

        {cartItems?.map((item)=>(
          <div key={item.id} className='flex justify-between py-2 border-b border-white/10'>
            <span className="">{item.title}</span>
            <span className="text-yellow-400">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}

        <div className="text-xl font-semibold mt-6">
          <span className="">
            Total Paid:
          </span>
          <span className="text-yellow-400">
            ${total.toFixed(2)}
          </span>
        </div>

        <Link to="/" className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-md font-semibold hover:bg-yellow-300 transition mt-6">
          Continue Shopping
        </Link>
      </motion.div>
    </div>
  )
}

export default OrderSuccess