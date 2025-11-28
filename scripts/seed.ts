import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../lib/db';
import User from '../models/User';
import Product from '../models/Product';
import Post from '../models/Post';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });
// Fallback to .env if .env.local doesn't exist or doesn't have the var (though usually .env.local is for secrets)
if (!process.env.MONGODB_URI) {
    dotenv.config({ path: '.env' });
}

const SAMPLE_PRODUCTS = [
    {
        name: 'Oura Ring Gen 3',
        brand: 'Oura',
        specs: {
            battery: '4-7 days',
            sensors: ['Heart Rate', 'Temperature', 'SpO2'],
            material: 'Titanium',
        },
        affiliateLinks: [
            { network: 'Amazon', url: 'https://amazon.com/oura-ring-dummy' },
            { network: 'Oura', url: 'https://ouraring.com/dummy' },
        ],
    },
    {
        name: 'Whoop 4.0',
        brand: 'Whoop',
        specs: {
            battery: '5 days',
            sensors: ['Heart Rate', 'Skin Temp', 'Blood Oxygen'],
            style: 'Strap',
        },
        affiliateLinks: [
            { network: 'Whoop', url: 'https://whoop.com/dummy' },
        ],
    },
    {
        name: 'Athletic Greens AG1',
        brand: 'Athletic Greens',
        specs: {
            servings: '30',
            type: 'Powder',
            ingredients: ['Vitamins', 'Minerals', 'Probiotics'],
        },
        affiliateLinks: [
            { network: 'AG1', url: 'https://athleticgreens.com/dummy' },
        ],
    },
    {
        name: 'Apollo Neuro',
        brand: 'Apollo Neuroscience',
        specs: {
            battery: '6-8 hours',
            modes: ['Energy', 'Social', 'Focus', 'Recover', 'Calm', 'Unwind', 'Sleep'],
        },
        affiliateLinks: [
            { network: 'Apollo', url: 'https://apolloneuro.com/dummy' },
        ],
    },
];

const SAMPLE_POSTS = [
    {
        title: 'Oura Ring Gen 3 Review: Is It Worth It?',
        slug: 'oura-ring-gen-3-review',
        summary: 'A comprehensive review of the Oura Ring Gen 3 after 6 months of use. We analyze sleep tracking, readiness scores, and activity monitoring.',
        category: 'Reviews',
        content: `
# Oura Ring Gen 3 Review

The Oura Ring has become synonymous with sleep tracking. But is the third generation worth the upgrade?

## Design and Comfort
The ring is lightweight and durable, made from titanium. It's comfortable enough to wear 24/7.

## Sleep Tracking
This is where Oura shines. The sleep staging is accurate compared to other consumer devices.

## Readiness Score
The readiness score helps you decide how hard to push yourself each day.

## Verdict
If you prioritize sleep and recovery, the Oura Ring Gen 3 is a fantastic investment.
    `,
        coverImage: 'https://images.unsplash.com/photo-1616400619175-5beda3a17896?auto=format&fit=crop&q=80&w=1000',
    },
    {
        title: 'Whoop 4.0 vs Oura Ring Gen 3',
        slug: 'whoop-4-vs-oura-ring-3',
        summary: 'The ultimate showdown between the two heavyweights of recovery tracking. Which one belongs on your wrist (or finger)?',
        category: 'Comparisons',
        content: `
# Whoop 4.0 vs Oura Ring Gen 3

Choosing between Whoop and Oura is tough. Both are excellent, but they serve different needs.

## Form Factor
- **Oura**: Ring. Discreet, jewelry-like.
- **Whoop**: Strap. Athletic, screen-less.

## Subscription Model
- **Oura**: Hardware cost + monthly sub (optional but recommended).
- **Whoop**: Subscription only (hardware included).

## Conclusion
Choose Oura for lifestyle integration and sleep focus. Choose Whoop for athletic performance and strain tracking.
    `,
        coverImage: 'https://images.unsplash.com/photo-1576243345690-8e4b728a3fa3?auto=format&fit=crop&q=80&w=1000',
    },
    {
        title: 'Top 5 Biohacking Supplements for Energy',
        slug: 'top-5-biohacking-supplements-energy',
        summary: 'Boost your mitochondria and reclaim your energy with these science-backed supplements.',
        category: 'Guides',
        content: `
# Top 5 Biohacking Supplements for Energy

Feeling sluggish? Here are the top supplements to boost your energy levels naturally.

1. **Magnesium**: Essential for over 300 biochemical reactions.
2. **Creatine**: Not just for bodybuilders, great for brain energy.
3. **CoQ10**: Fuels your mitochondria.
4. **Vitamin D**: Crucial for immune function and energy.
5. **Omega-3s**: Brain health and inflammation reduction.

*Disclaimer: Consult your doctor before starting any new supplement regimen.*
    `,
        coverImage: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=1000',
    },
    {
        title: 'How to Optimize Your Sleep Environment',
        slug: 'optimize-sleep-environment',
        summary: 'Turn your bedroom into a sleep sanctuary with these simple tips.',
        category: 'Guides',
        content: `
# How to Optimize Your Sleep Environment

Sleep is the foundation of health. Here is how to fix your room:

- **Blackout Curtains**: Make it pitch black.
- **Temperature**: Keep it cool (around 65°F / 18°C).
- **Noise**: Use white noise or earplugs if needed.
- **Air Quality**: Consider an air purifier.
    `,
        coverImage: 'https://images.unsplash.com/photo-1505693416388-b0346efee535?auto=format&fit=crop&q=80&w=1000',
    },
];

async function seed() {
    try {
        console.log('Connecting to MongoDB...');
        await connectDB();
        console.log('Connected!');

        // Clear existing data
        console.log('Clearing existing data...');
        await User.deleteMany({});
        await Product.deleteMany({});
        await Post.deleteMany({});

        // Create Admin User
        console.log('Creating admin user...');
        const hashedPassword = await bcrypt.hash('password123', 10);
        const adminUser = await User.create({
            name: 'Admin User',
            email: 'admin@example.com',
            password: hashedPassword,
            role: 'admin',
        });

        // Create Products
        console.log('Creating products...');
        const createdProducts = await Product.create(SAMPLE_PRODUCTS);

        // Map product names to IDs for easy lookup
        const productMap = new Map();
        createdProducts.forEach(p => productMap.set(p.name, p._id));

        // Prepare Posts with references
        console.log('Creating posts...');
        const postsWithRefs = SAMPLE_POSTS.map(post => {
            let relatedProducts: any[] = [];

            if (post.slug.includes('oura')) {
                relatedProducts.push(productMap.get('Oura Ring Gen 3'));
            }
            if (post.slug.includes('whoop')) {
                relatedProducts.push(productMap.get('Whoop 4.0'));
            }

            return {
                ...post,
                author: adminUser._id,
                products: relatedProducts.filter(Boolean), // Remove undefined if product not found
            };
        });

        await Post.create(postsWithRefs);

        console.log('Seeding completed successfully!');
        console.log('-----------------------------------');
        console.log('Admin Credentials:');
        console.log('Email: admin@example.com');
        console.log('Password: password123');
        console.log('-----------------------------------');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
}

seed();
