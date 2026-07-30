export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorAvatar: string;
  category: string;
  image: string;
  date: string;
  readingTime: string;
  featured: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'art-of-minimalist-design',
    title: 'The Art of Minimalist Design in Everyday Objects',
    excerpt:
      'How the principles of minimalism shape the products we use daily — and why less truly is more.',
    content: `Minimalism isn't about having less — it's about making room for more of what matters. In product design, this philosophy translates to objects that are purposeful, beautiful, and enduring.

## The Origins

The minimalist movement in design traces back to the post-war era, where designers like Dieter Rams pioneered the principle of "less but better." His ten principles of good design — innovative, useful, aesthetic, understandable, honest, unobtrusive, long-lasting, thorough, environmentally friendly, and as little design as possible — remain the benchmark today.

## What Makes a Design Minimalist?

At its core, minimalist design strips away the non-essential to reveal what's truly important. This doesn't mean bare or boring. Instead, every element that remains must earn its place through purpose and precision.

Consider the everyday objects we carry: a well-designed pen, a thoughtfully crafted wallet, a beautifully simple watch. These objects don't shout for attention. They quietly do their job with grace, and in doing so, they become a pleasure to use and behold.

## The Emotional Connection

There's a profound emotional satisfaction in using a well-designed object. When a jacket fits perfectly, when a phone feels just right in your hand, when a lamp casts exactly the right light — these moments of alignment between form and function create a sense of harmony that enriches our daily experience.

## Applying Minimalism to Your Life

You don't need to overhaul your entire life to embrace minimalism in design. Start by being more intentional about the objects you bring into your space. Ask yourself: Does this serve a purpose? Does it bring me joy? Will it last?

The answers might surprise you — and lead to a more considered, satisfying relationship with the things around you.`,
    author: 'Priya Sharma',
    authorAvatar: '',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
    date: '2025-12-20',
    readingTime: '5 min read',
    featured: true,
  },
  {
    id: 'blog-2',
    slug: 'sustainable-fashion-guide',
    title: 'Your Guide to Building a Sustainable Wardrobe',
    excerpt:
      "Practical tips for curating a wardrobe that's kinder to the planet without compromising on style.",
    content: `The fashion industry is one of the largest polluters in the world. But as consumers, we have the power to drive change through our choices. Building a sustainable wardrobe isn't about perfection — it's about progress.

## Quality Over Quantity

The most sustainable garment is the one you already own. When you do buy new, invest in pieces that are built to last. Look for natural fibers like organic cotton, linen, hemp, and wool. Check the construction — reinforced seams, quality zippers, and proper finishing are signs of a well-made garment.

## The Capsule Wardrobe Concept

A capsule wardrobe is a curated collection of essential pieces that can be mixed and matched to create countless outfits. Typically 30-40 items, it includes versatile basics, a few statement pieces, and quality outerwear. The result? Less decision fatigue, more intentional dressing, and significantly less waste.

## Care Is Key

How you care for your clothes dramatically impacts their lifespan. Wash less frequently, use cold water, air dry when possible, and learn basic mending skills. A small tear or loose button doesn't mean the end of a garment's life.

## Second-Hand First

Before buying new, explore thrift stores, consignment shops, and resale platforms. Vintage pieces add unique character to your wardrobe and come with zero environmental cost.`,
    author: 'Ananya Kapoor',
    authorAvatar: '',
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80',
    date: '2025-12-15',
    readingTime: '7 min read',
    featured: true,
  },
  {
    id: 'blog-3',
    slug: 'perfect-home-office-setup',
    title: 'Creating the Perfect Home Office Setup',
    excerpt:
      'Transform your workspace into a sanctuary of productivity and comfort with these essential tips.',
    content: `Whether you work from home full-time or occasionally need a productive space, your home office setup plays a crucial role in your comfort, health, and output.

## Start With Ergonomics

Your chair is the most important investment you'll make. Look for adjustable lumbar support, armrests, and seat height. Your desk should allow your elbows to rest at a 90-degree angle. Your monitor should be at eye level to prevent neck strain.

## Light Matters

Natural light is ideal for productivity and mood. Position your desk perpendicular to windows to minimize glare. Supplement with a quality desk lamp that offers adjustable color temperature — warmer for creative work, cooler for focused tasks.

## Declutter Intentionally

A clean workspace promotes a clear mind. Invest in cable management solutions, keep only essential items on your desk, and create a designated spot for everything. Consider minimalist desk accessories that serve their purpose without visual noise.

## Bring in Nature

Plants don't just look good — they improve air quality and reduce stress. Low-maintenance options like snake plants, pothos, or succulents thrive in office environments and add life to your space.`,
    author: 'Vikram Desai',
    authorAvatar: '',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    date: '2025-12-10',
    readingTime: '6 min read',
    featured: false,
  },
  {
    id: 'blog-4',
    slug: 'skincare-routine-simplified',
    title: 'A Skincare Routine Simplified: Less Products, Better Results',
    excerpt:
      "You don't need a 10-step routine for great skin. Here's how to streamline without sacrificing results.",
    content: `The beauty industry wants you to believe you need dozens of products for great skin. The truth? A simple, consistent routine with the right products will outperform a complex routine you can't maintain.

## The Core Three

At minimum, everyone needs three things: a gentle cleanser, a moisturizer, and sunscreen. That's it. Everything else is optional and should address specific concerns.

Cleanse twice daily — morning and night. Moisturize immediately after cleansing while skin is still damp to lock in hydration. Apply sunscreen every morning, rain or shine.

## Targeted Treatments

Once your core routine is solid, you can add targeted treatments. Vitamin C in the morning for antioxidant protection and brightness. Retinol at night for cell turnover and anti-aging. These are the two most evidence-backed ingredients in skincare.

## Listen to Your Skin

Your skin's needs change with seasons, stress, and age. Pay attention and adjust accordingly. What works in humid summer may not work in dry winter. The most important skill in skincare is learning to listen to what your skin is telling you.`,
    author: 'Dr. Meera Iyer',
    authorAvatar: '',
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80',
    date: '2025-12-05',
    readingTime: '4 min read',
    featured: true,
  },
  {
    id: 'blog-5',
    slug: 'future-of-wearable-technology',
    title: 'The Future of Wearable Technology: Beyond the Wrist',
    excerpt:
      'From smart rings to AR glasses, wearable tech is evolving in exciting new directions.',
    content: `Smartwatches were just the beginning. The next generation of wearable technology is smaller, more capable, and more seamlessly integrated into our lives than ever before.

## Beyond the Wrist

Smart rings are emerging as the next frontier. They pack heart rate monitoring, sleep tracking, and even blood oxygen sensors into a form factor that's barely noticeable. For many, this is the sweet spot — powerful health tracking without the bulk of a watch.

## Audio Wearables

Hearables — smart earbuds and headphones — are becoming health devices too. Future generations will monitor heart rate, body temperature, and even detect falls. They'll translate languages in real-time and provide audio augmented reality experiences.

## The Privacy Question

As wearables collect more personal data, privacy becomes paramount. Look for devices that process data on-device rather than in the cloud, offer transparent data policies, and give you control over what's shared.

## What's Next

Flexible displays, biometric clothing, and even smart tattoos are on the horizon. The future of wearable tech isn't about strapping more devices to your body — it's about technology that disappears into the fabric of your life.`,
    author: 'Rahul Nair',
    authorAvatar: '',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80',
    date: '2025-11-28',
    readingTime: '8 min read',
    featured: false,
  },
  {
    id: 'blog-6',
    slug: 'gift-guide-2025',
    title: 'The 2025 Holiday Gift Guide: Thoughtful Presents for Everyone',
    excerpt:
      'Curated gift ideas across every budget — from under ₹2,000 to splurge-worthy investments.',
    content: `Finding the perfect gift is about thoughtfulness, not price tag. Whether you're shopping for a tech enthusiast, a fashion lover, or someone who already has everything, here's our curated guide.

## Under ₹3,000

The Helix Leather Cardholder — a slim, elegant accessory that elevates everyday carry. The Cove Hydrating Face Serum — a luxurious self-care staple. Both prove that great gifts don't need a big budget.

## Under ₹10,000

The Helix Minimalist Backpack is the gift that keeps giving — perfect for commuters, travelers, and anyone who appreciates good design. The Drift Ceramic Plant Pot Set is ideal for the plant lover who deserves something special.

## Under ₹25,000

The Aether Wireless Headphones are a crowd-pleaser — everyone deserves great sound. The Vertex Wool Blend Bomber is a statement piece that any fashion-conscious person will treasure.

## The Splurge

For someone truly special, the Nova Smart Watch Ultra combines cutting-edge technology with heirloom-quality craftsmanship. It's the kind of gift that becomes a daily companion for years to come.

Remember: the best gifts show that you pay attention to what people love. Happy gifting!`,
    author: 'The Apna Cart Team',
    authorAvatar: '',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80',
    date: '2025-11-20',
    readingTime: '6 min read',
    featured: false,
  },
];

export const blogCategories = ['Design', 'Fashion', 'Lifestyle', 'Beauty', 'Technology'];
