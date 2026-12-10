
import React from 'react'
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaBox, FaCreditCard, FaTruck, FaQuestionCircle } from 'react-icons/fa'

const Contact = () => {

  const faqs = [
    {
      question: 'How can I track my order?',
      answer: 'You can track your order by visiting the My Orders section of your account.'
    },
    {
      question: 'What if my order is delayed?',
      answer: 'You can contact our support team with your Order ID to get an update.'
    },
    {
      question: 'Can I cancel my order?',
      answer: 'Order cancellation depends on the current status of your order.'
    },
    {
      question: 'What if I receive an incorrect order?',
      answer: 'Please contact our support team and share your order details so we can assist you.'
    },
    {
      question: 'How can I get a refund?',
      answer: 'For payment or refund-related queries, contact our support team with your Order ID.'
    }
  ]

  return (
    <div className='my-12'>

      {/* Contact Heading */}
      <div className='text-center mb-14'>
        <p className='text-3xl font-medium text-gray-700'>
          CONTACT <span className='text-[#E04D0E]'>US</span>
        </p>
        <p className='text-gray-500 text-sm mt-3'>
          Have a question or need help with your order? We're here for you.
        </p>
      </div>


      {/* Contact Information */}
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16 mx-5'>

        <div className='flex items-center gap-4 border border-gray-200 p-5 rounded-lg'>
          <div className='w-12 h-12 shrink-0 bg-[#fff0e9] text-[#E04D0E] flex items-center justify-center rounded-full text-lg'>
            <FaPhoneAlt />
          </div>
          <div>
            <p className='font-medium text-gray-800'>Call Us</p>
            <p className='text-gray-500 text-sm mt-1'>+91 98765 43210</p>
          </div>
        </div>

        <div className='flex items-center gap-4 border border-gray-200 p-5 rounded-lg'>
          <div className='w-12 h-12 shrink-0 bg-[#fff0e9] text-[#E04D0E] flex items-center justify-center rounded-full text-lg'>
            <FaEnvelope />
          </div>
          <div>
            <p className='font-medium text-gray-800'>Email Us</p>
            <p className='text-gray-500 text-sm mt-1'>contact@dishly.com</p>
          </div>
        </div>

        <div className='flex items-center gap-4 border border-gray-200 p-5 rounded-lg'>
          <div className='w-12 h-12 shrink-0 bg-[#fff0e9] text-[#E04D0E] flex items-center justify-center rounded-full text-lg'>
            <FaMapMarkerAlt />
          </div>
          <div>
            <p className='font-medium text-gray-800'>Our Location</p>
            <p className='text-gray-500 text-sm mt-1'>India</p>
          </div>
        </div>

        <div className='flex items-center gap-4 border border-gray-200 p-5 rounded-lg'>
          <div className='w-12 h-12 shrink-0 bg-[#fff0e9] text-[#E04D0E] flex items-center justify-center rounded-full text-lg'>
            <FaClock />
          </div>
          <div>
            <p className='font-medium text-gray-800'>Working Hours</p>
            <p className='text-gray-500 text-sm mt-1'>9:00 AM - 11:00 PM</p>
          </div>
        </div>

      </div>


        <div className='flex flex-col items-center'>

          <p className='text-[#E04D0E] text-sm font-medium mb-3'>
            CUSTOMER SUPPORT
          </p>

          <h2 className='text-3xl font-semibold text-gray-800 leading-snug'>
            We're Here To Help
            <span className='text-[#E04D0E]'> You!</span>
          </h2>

          <p className='text-gray-500 text-sm leading-7 mt-4'>
            Your satisfaction matters to us. Whether you have questions
            about your order, delivery or payment, our support team is
            always ready to assist you.
          </p>

          <div className='my-12 flex gap-6 '>

            <div className='flex gap-4 items-start'>
              <div className='w-11 h-11 shrink-0 bg-[#fff0e9] text-[#E04D0E] flex items-center justify-center rounded-lg text-lg'>
                <FaBox />
              </div>
              <div>
                <h3 className='text-gray-800 font-medium'>Order Related Issues</h3>
                <p className='text-gray-500 text-sm mt-1 leading-6'>
                  Get help with order tracking, cancellations and missing items.
                </p>
              </div>
            </div>

            <div className='flex gap-4 items-start'>
              <div className='w-11 h-11 shrink-0 bg-[#fff0e9] text-[#E04D0E] flex items-center justify-center rounded-lg text-lg'>
                <FaTruck />
              </div>
              <div>
                <h3 className='text-gray-800 font-medium'>Delivery Support</h3>
                <p className='text-gray-500 text-sm mt-1 leading-6'>
                  Facing a delivery delay? Let us know and we'll help you.
                </p>
              </div>
            </div>

            <div className='flex gap-4 items-start'>
              <div className='w-11 h-11 shrink-0 bg-[#fff0e9] text-[#E04D0E] flex items-center justify-center rounded-lg text-lg'>
                <FaCreditCard />
              </div>
              <div>
                <h3 className='text-gray-800 font-medium'>Payment & Refunds</h3>
                <p className='text-gray-500 text-sm mt-1 leading-6'>
                  Need assistance with payments or refunds? Contact us.
                </p>
              </div>
            </div>

          </div>

        </div>
        


      {/* FAQ Section */}
      <div className='my-12'>

        <div className='text-center mb-10'>
          <p className='text-3xl font-medium text-gray-700'>
            FREQUENTLY ASKED <span className='text-[#E04D0E]'>QUESTIONS</span>
          </p>
          <p className='text-gray-500 text-sm mt-3'>
            Find answers to some of the most common questions.
          </p>
        </div>

        <div className='max-w-3xl mx-auto flex flex-col gap-3'>

          {faqs.map((faq, index) => (
            <details
              key={index}
              className='group border border-gray-200 rounded-lg p-5'
            >
              <summary className='flex items-center justify-between gap-4 cursor-pointer list-none text-gray-800 font-medium text-sm'>
                {faq.question}

                <span className='text-[#E04D0E] text-xl group-open:rotate-45 transition-transform'>
                  +
                </span>
              </summary>

              <p className='text-gray-500 text-sm leading-6 mt-4'>
                {faq.answer}
              </p>
            </details>
          ))}

        </div>

      </div>
    </div>
  )
}

export default Contact
