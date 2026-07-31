import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const placeholderProducts = [
  {
    name: '[Placeholder] Structured Wrap Dress',
    description: 'A tailored wrap dress balancing sharp structure with soft, flowing movement. Made to order in your chosen fabric.',
    category: 'Dresses',
    price: 8500000, // ₦85,000 in kobo
    images: ['https://placehold.co/600x800?text=Structured+Wrap+Dress'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Italian crepe',
    isBespokeOnly: false,
    stockStatus: 'in_stock',
    leadTimeDays: 14,
  },
  {
    name: '[Placeholder] Asymmetric Blazer',
    description: 'A sculptural blazer with an asymmetric closure, designed as personal armor for the woman in transition.',
    category: 'Outerwear',
    price: 12000000, // ₦120,000
    images: ['https://placehold.co/600x800?text=Asymmetric+Blazer'],
    sizes: ['S', 'M', 'L'],
    fabric: 'Wool blend',
    isBespokeOnly: false,
    stockStatus: 'made_to_order',
    leadTimeDays: 21,
  },
  {
    name: '[Placeholder] Fully Bespoke Gown',
    description: 'A completely custom gown built around your measurements, story, and occasion. Consultation required.',
    category: 'Gowns',
    price: 25000000, // ₦250,000
    images: ['https://placehold.co/600x800?text=Bespoke+Gown'],
    sizes: [],
    fabric: 'Client\'s choice',
    isBespokeOnly: true,
    stockStatus: 'made_to_order',
    leadTimeDays: 30,
  },
]

async function main() {
  console.log('Seeding database...')

  for (const product of placeholderProducts) {
    await prisma.product.create({ data: product })
  }

  console.log(`Seeded ${placeholderProducts.length} placeholder products.`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })