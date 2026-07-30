export const siteConfig = {
  name: 'Apna Cart',
  tagline: 'Curated Premium Products',
  description:
    'Your destination for thoughtfully curated premium products. We believe in quality, design, and exceptional experiences.',
  email: 'hello@apnacart.com',
  phone: '+91 1800 123 4567',
  address: '42, Indiranagar, Bangalore, Karnataka 560038',
  social: {
    instagram: '@apnacart',
    twitter: '@apnacart',
    youtube: '@apnacart',
  },
};

export const faqs = [
  {
    question: 'What is your return policy?',
    answer:
      "We offer a 30-day hassle-free return policy on all unused items in their original packaging. Simply initiate a return through your account, and we'll arrange a free pickup.",
  },
  {
    question: 'How long does shipping take?',
    answer:
      'Standard delivery takes 3-5 business days within India. Express shipping is available for an additional fee and delivers within 1-2 business days. International shipping takes 7-14 business days.',
  },
  {
    question: 'Do you ship internationally?',
    answer:
      'Yes, we ship to select international destinations. Shipping costs and delivery times vary by location. You can see the exact shipping cost at checkout before completing your order.',
  },
  {
    question: 'How can I track my order?',
    answer:
      "Once your order is shipped, you'll receive a tracking number via email. You can also track your order anytime from the Orders section in your account.",
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit and debit cards (Visa, Mastercard, RuPay), UPI (Google Pay, PhonePe, Paytm), net banking, and Cash on Delivery for eligible orders.',
  },
  {
    question: 'Can I change or cancel my order?',
    answer:
      'You can modify or cancel your order within 1 hour of placing it. After that, the order enters processing and cannot be changed. Contact our support team for assistance.',
  },
  {
    question: 'Are my payment details secure?',
    answer:
      'Absolutely. We use industry-standard SSL encryption to protect your data. All payment processing is handled by trusted, PCI-compliant payment gateways.',
  },
  {
    question: 'Do you offer gift wrapping?',
    answer:
      'Yes, we offer premium gift wrapping for an additional ₹99. You can select this option at checkout and include a personalized message with your gift.',
  },
];

export const aboutContent = {
  mission:
    'To make premium design accessible to everyone, curating products that bring joy, function, and beauty into everyday life.',
  vision:
    'A world where every object in your life is thoughtfully designed, honestly made, and built to last.',
  story: [
    {
      year: '2023',
      title: 'The Beginning',
      description:
        'Apna Cart was founded with a simple idea: shopping for quality products should feel as good as owning them. Our founders, frustrated with the sea of mediocre options, set out to curate only the best.',
    },
    {
      year: '2024',
      title: 'Growth & Community',
      description:
        'We grew from a small curated collection to a platform hosting dozens of premium brands. Our community of discerning shoppers grew alongside us, shaping everything we do.',
    },
    {
      year: '2025',
      title: 'Design-First Future',
      description:
        "Today, we're India's destination for premium design. We partner with brands that share our values: exceptional quality, thoughtful design, and sustainable practices.",
    },
  ],
  values: [
    {
      title: 'Quality Above All',
      description:
        "Every product on our platform is vetted for quality, durability, and design. We'd rather have fewer products than compromise on standards.",
    },
    {
      title: 'Thoughtful Curation',
      description:
        "We don't just add products — we curate them. Each item tells a story and serves a purpose in creating a more beautiful, functional life.",
    },
    {
      title: 'Exceptional Experience',
      description:
        "From browsing to unboxing, every interaction with Apna Cart should feel premium. We obsess over the details so you don't have to.",
    },
    {
      title: 'Sustainability',
      description:
        'We believe in buying less and buying better. We prioritize brands that use sustainable materials, ethical manufacturing, and timeless design.',
    },
  ],
};

export const notifications = [
  {
    id: 'notif-1',
    title: 'Order Delivered',
    message: 'Your Aether Wireless Headphones have been delivered. We hope you love them!',
    type: 'order' as const,
    read: false,
    createdAt: '2025-12-18T10:30:00',
  },
  {
    id: 'notif-2',
    title: 'Flash Sale Alert',
    message: 'Up to 40% off on selected electronics. Hurry, offers end soon!',
    type: 'promotion' as const,
    read: false,
    createdAt: '2025-12-17T09:00:00',
  },
  {
    id: 'notif-3',
    title: 'Order Shipped',
    message: 'Your Cove Skincare Trio is on its way! Track your package now.',
    type: 'order' as const,
    read: true,
    createdAt: '2025-12-16T14:00:00',
  },
  {
    id: 'notif-4',
    title: 'New Arrivals',
    message: 'The Winter Collection is here. Discover new products from your favorite brands.',
    type: 'promotion' as const,
    read: true,
    createdAt: '2025-12-15T11:00:00',
  },
  {
    id: 'notif-5',
    title: 'Wishlist Price Drop',
    message: "The Helix Wool Overcoat is now 22% off. Don't miss out!",
    type: 'system' as const,
    read: true,
    createdAt: '2025-12-14T08:00:00',
  },
];

export const testimonials = [
  {
    id: 'test-1',
    quote:
      "The quality of products on Apna Cart is exceptional. I've been a loyal customer for over a year and every purchase has exceeded my expectations.",
    author: 'Isha Verma',
    role: 'Regular Customer',
    rating: 5,
  },
  {
    id: 'test-2',
    quote:
      'Finally, a shopping experience that feels premium without being pretentious. The curation is thoughtful and the delivery experience is flawless.',
    author: 'Karan Malhotra',
    role: 'First-time Buyer',
    rating: 5,
  },
  {
    id: 'test-3',
    quote:
      'I love how easy it is to discover new brands on Apna Cart. The product recommendations are spot-on and the packaging is always beautiful.',
    author: 'Neha Gupta',
    role: 'Frequent Shopper',
    rating: 5,
  },
  {
    id: 'test-4',
    quote:
      'The customer service team went above and beyond to help me with a return. This is how every shopping platform should treat its customers.',
    author: 'Rohan Desai',
    role: 'Verified Buyer',
    rating: 4,
  },
];
