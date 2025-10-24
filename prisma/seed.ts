import { PrismaClient, ProductCategory, UserRole } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Début du seeding...')

  // Clear existing data
  console.log('🗑️  Suppression des données existantes...')
  await prisma.activityLog.deleteMany()
  await prisma.priceHistory.deleteMany()
  await prisma.review.deleteMany()
  await prisma.notification.deleteMany()
  await prisma.deliveryRoute.deleteMany()
  await prisma.delivery.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.cartItem.deleteMany()
  await prisma.cart.deleteMany()
  await prisma.favoriteProduct.deleteMany()
  await prisma.referral.deleteMany()
  await prisma.promotion.deleteMany()
  await prisma.productPrice.deleteMany()
  await prisma.product.deleteMany()
  await prisma.storeLocation.deleteMany()
  await prisma.store.deleteMany()
  await prisma.shopperProfile.deleteMany()
  await prisma.userPreference.deleteMany()
  await prisma.user.deleteMany()

  // Create Users
  console.log('👥 Création des utilisateurs...')
  const hashedPassword = await bcrypt.hash('password123', 10)

  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@test.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'System',
      phone: '+32470123456',
      role: UserRole.ADMIN,
      address: 'Rue de l\'Admin 1',
      city: 'Liège',
      postalCode: '4000',
      latitude: 50.6326,
      longitude: 5.5797,
      emailVerified: true,
      phoneVerified: true,
      referralCode: 'ADMIN001',
      preferences: {
        create: {},
      },
    },
  })

  const clientUser = await prisma.user.create({
    data: {
      email: 'client@test.com',
      password: hashedPassword,
      firstName: 'Sophie',
      lastName: 'Martin',
      phone: '+32471234567',
      role: UserRole.CLIENT,
      address: 'Rue des Lilas 25',
      city: 'Liège',
      postalCode: '4020',
      latitude: 50.6405,
      longitude: 5.5887,
      emailVerified: true,
      phoneVerified: true,
      isPremium: true,
      premiumUntil: new Date('2025-12-31'),
      credits: 10,
      referralCode: 'SM789ABC',
      preferences: {
        create: {
          isBio: true,
          autoReplaceUnavailable: true,
          maxStores: 3,
          emailNotifications: true,
          promoAlerts: true,
        },
      },
    },
  })

  const shopperUser = await prisma.user.create({
    data: {
      email: 'shopper@test.com',
      password: hashedPassword,
      firstName: 'Marc',
      lastName: 'Dupont',
      phone: '+32472345678',
      role: UserRole.SHOPPER,
      address: 'Avenue du Commerce 10',
      city: 'Liège',
      postalCode: '4000',
      latitude: 50.6333,
      longitude: 5.5800,
      emailVerified: true,
      phoneVerified: true,
      referralCode: 'MD456XYZ',
      shopperProfile: {
        create: {
          isApproved: true,
          rating: 4.8,
          completedOrders: 127,
          hasVehicle: true,
          vehicleType: 'car',
          isAvailable: true,
          maxRadius: 10,
          hasInsulatedBags: true,
          hasCoolers: true,
          idCardVerified: true,
          bankAccountVerified: true,
          totalEarnings: 1854.50,
        },
      },
    },
  })

  console.log('✅ Utilisateurs créés')

  // Create Stores
  console.log('🏪 Création des enseignes...')
  const stores = await Promise.all([
    prisma.store.create({
      data: {
        name: 'Colruyt',
        slug: 'colruyt',
        logo: '/colruyt-logo.png',
        description: 'Les prix les plus bas',
        hasCollectService: true,
        collectFee: 0,
        website: 'https://www.colruyt.be',
        phone: '+3223630363',
        storeLocations: {
          create: [
            {
              name: 'Colruyt Liège Centre',
              address: 'Rue Pont d\'Avroy 15',
              city: 'Liège',
              postalCode: '4000',
              latitude: 50.6412,
              longitude: 5.5738,
              openingHours: {
                monday: { open: '08:30', close: '19:00' },
                tuesday: { open: '08:30', close: '19:00' },
                wednesday: { open: '08:30', close: '19:00' },
                thursday: { open: '08:30', close: '19:00' },
                friday: { open: '08:30', close: '19:00' },
                saturday: { open: '08:30', close: '18:00' },
                sunday: { open: 'closed', close: 'closed' },
              },
            },
          ],
        },
      },
    }),
    prisma.store.create({
      data: {
        name: 'Carrefour',
        slug: 'carrefour',
        logo: '/carrefour-logo.png',
        description: 'Tout sous un même toit',
        hasCollectService: true,
        collectFee: 2.50,
        website: 'https://www.carrefour.be',
        phone: '+3223634040',
        storeLocations: {
          create: [
            {
              name: 'Carrefour Hypermarché Liège',
              address: 'Rue du Laveu 87',
              city: 'Liège',
              postalCode: '4000',
              latitude: 50.6298,
              longitude: 5.5953,
              openingHours: {
                monday: { open: '09:00', close: '20:00' },
                tuesday: { open: '09:00', close: '20:00' },
                wednesday: { open: '09:00', close: '20:00' },
                thursday: { open: '09:00', close: '20:00' },
                friday: { open: '09:00', close: '20:00' },
                saturday: { open: '09:00', close: '20:00' },
                sunday: { open: '09:00', close: '18:00' },
              },
            },
          ],
        },
      },
    }),
    prisma.store.create({
      data: {
        name: 'Delhaize',
        slug: 'delhaize',
        logo: '/delhaize-logo.png',
        description: 'Qualité et fraîcheur',
        hasCollectService: true,
        collectFee: 3.00,
        website: 'https://www.delhaize.be',
        phone: '+3222412111',
        storeLocations: {
          create: [
            {
              name: 'Delhaize Liège Guillemins',
              address: 'Place des Guillemins 2',
              city: 'Liège',
              postalCode: '4000',
              latitude: 50.6244,
              longitude: 5.5676,
              openingHours: {
                monday: { open: '07:00', close: '21:00' },
                tuesday: { open: '07:00', close: '21:00' },
                wednesday: { open: '07:00', close: '21:00' },
                thursday: { open: '07:00', close: '21:00' },
                friday: { open: '07:00', close: '21:00' },
                saturday: { open: '07:00', close: '21:00' },
                sunday: { open: '08:00', close: '20:00' },
              },
            },
          ],
        },
      },
    }),
    prisma.store.create({
      data: {
        name: 'Aldi',
        slug: 'aldi',
        logo: '/aldi-logo.png',
        description: 'Simple. Malin.',
        hasCollectService: false,
        website: 'https://www.aldi.be',
        phone: '+3227912020',
        storeLocations: {
          create: [
            {
              name: 'Aldi Liège Outremeuse',
              address: 'Rue Puits-en-Sock 45',
              city: 'Liège',
              postalCode: '4020',
              latitude: 50.6451,
              longitude: 5.5843,
              openingHours: {
                monday: { open: '08:30', close: '19:30' },
                tuesday: { open: '08:30', close: '19:30' },
                wednesday: { open: '08:30', close: '19:30' },
                thursday: { open: '08:30', close: '19:30' },
                friday: { open: '08:30', close: '19:30' },
                saturday: { open: '08:30', close: '19:00' },
                sunday: { open: 'closed', close: 'closed' },
              },
            },
          ],
        },
      },
    }),
    prisma.store.create({
      data: {
        name: 'Lidl',
        slug: 'lidl',
        logo: '/lidl-logo.png',
        description: 'En Belgique, on est tous pareils',
        hasCollectService: false,
        website: 'https://www.lidl.be',
        phone: '+3227913030',
        storeLocations: {
          create: [
            {
              name: 'Lidl Liège Sclessin',
              address: 'Rue du Pairay 112',
              city: 'Liège',
              postalCode: '4000',
              latitude: 50.6173,
              longitude: 5.5912,
              openingHours: {
                monday: { open: '08:00', close: '20:00' },
                tuesday: { open: '08:00', close: '20:00' },
                wednesday: { open: '08:00', close: '20:00' },
                thursday: { open: '08:00', close: '20:00' },
                friday: { open: '08:00', close: '20:00' },
                saturday: { open: '08:00', close: '20:00' },
                sunday: { open: 'closed', close: 'closed' },
              },
            },
          ],
        },
      },
    }),
  ])

  console.log('✅ Enseignes créées')

  // Create Products
  console.log('🥗 Création des produits...')
  const products = [
    // Fruits & Légumes
    {
      name: 'Pommes Golden',
      category: ProductCategory.FRUITS_VEGETABLES,
      brand: null,
      unit: 'kg',
      weight: 1000,
      imageUrl: '/products/pommes.jpg',
      isBio: false,
      isVegan: true,
      isVegetarian: true,
      barcode: '5400141234567',
    },
    {
      name: 'Carottes Bio',
      category: ProductCategory.FRUITS_VEGETABLES,
      brand: null,
      unit: 'kg',
      weight: 500,
      imageUrl: '/products/carottes.jpg',
      isBio: true,
      isVegan: true,
      isVegetarian: true,
      isLocal: true,
      barcode: '5400141234568',
    },
    {
      name: 'Tomates en grappe',
      category: ProductCategory.FRUITS_VEGETABLES,
      brand: null,
      unit: 'kg',
      weight: 500,
      imageUrl: '/products/tomates.jpg',
      isBio: false,
      isVegan: true,
      isVegetarian: true,
      barcode: '5400141234569',
    },
    // Viandes
    {
      name: 'Escalopes de poulet',
      category: ProductCategory.MEAT,
      brand: null,
      unit: 'kg',
      weight: 500,
      imageUrl: '/products/poulet.jpg',
      isBio: false,
      barcode: '5400141234570',
    },
    {
      name: 'Steak haché pur boeuf',
      category: ProductCategory.MEAT,
      brand: null,
      unit: 'kg',
      weight: 500,
      imageUrl: '/products/steak.jpg',
      isBio: false,
      barcode: '5400141234571',
    },
    // Produits laitiers
    {
      name: 'Lait demi-écrémé',
      category: ProductCategory.DAIRY,
      brand: 'Inex',
      unit: 'l',
      weight: 1000,
      imageUrl: '/products/lait.jpg',
      isBio: false,
      isVegetarian: true,
      barcode: '5400141234572',
    },
    {
      name: 'Yaourts nature',
      category: ProductCategory.DAIRY,
      brand: 'Danone',
      unit: 'pack',
      weight: 500,
      imageUrl: '/products/yaourt.jpg',
      isBio: false,
      isVegetarian: true,
      barcode: '5400141234573',
    },
    {
      name: 'Fromage Gouda',
      category: ProductCategory.DAIRY,
      brand: null,
      unit: 'piece',
      weight: 250,
      imageUrl: '/products/fromage.jpg',
      isBio: false,
      isVegetarian: true,
      barcode: '5400141234574',
    },
    // Épicerie
    {
      name: 'Pâtes Spaghetti',
      category: ProductCategory.GROCERY,
      brand: 'Barilla',
      unit: 'pack',
      weight: 500,
      imageUrl: '/products/pates.jpg',
      isBio: false,
      isVegan: true,
      isVegetarian: true,
      barcode: '5400141234575',
    },
    {
      name: 'Riz Basmati',
      category: ProductCategory.GROCERY,
      brand: 'Tilda',
      unit: 'kg',
      weight: 1000,
      imageUrl: '/products/riz.jpg',
      isBio: false,
      isVegan: true,
      isVegetarian: true,
      barcode: '5400141234576',
    },
    {
      name: 'Huile d\'olive extra vierge',
      category: ProductCategory.GROCERY,
      brand: 'Bertolli',
      unit: 'l',
      weight: 1000,
      imageUrl: '/products/huile.jpg',
      isBio: false,
      isVegan: true,
      isVegetarian: true,
      barcode: '5400141234577',
    },
    // Boissons
    {
      name: 'Coca-Cola',
      category: ProductCategory.BEVERAGES,
      brand: 'Coca-Cola',
      unit: 'l',
      weight: 1500,
      imageUrl: '/products/coca.jpg',
      isBio: false,
      isVegan: true,
      isVegetarian: true,
      barcode: '5400141234578',
    },
    {
      name: 'Eau minérale Spa',
      category: ProductCategory.BEVERAGES,
      brand: 'Spa',
      unit: 'l',
      weight: 1500,
      imageUrl: '/products/eau.jpg',
      isBio: false,
      isVegan: true,
      isVegetarian: true,
      barcode: '5400141234579',
    },
    {
      name: 'Jus d\'orange 100%',
      category: ProductCategory.BEVERAGES,
      brand: 'Tropicana',
      unit: 'l',
      weight: 1000,
      imageUrl: '/products/jus.jpg',
      isBio: false,
      isVegan: true,
      isVegetarian: true,
      barcode: '5400141234580',
    },
  ]

  const createdProducts = []
  for (const productData of products) {
    const product = await prisma.product.create({
      data: productData,
    })
    createdProducts.push(product)
  }

  console.log(`✅ ${createdProducts.length} produits créés`)

  // Create Product Prices
  console.log('💰 Création des prix...')
  for (const product of createdProducts) {
    for (const store of stores) {
      // Generate random price between 1€ and 10€ with variations per store
      const basePrice = Math.random() * 9 + 1
      let storeMultiplier = 1

      // Colruyt and Aldi/Lidl are generally cheaper
      if (store.slug === 'colruyt') storeMultiplier = 0.9
      if (store.slug === 'aldi' || store.slug === 'lidl') storeMultiplier = 0.85
      // Delhaize is generally more expensive
      if (store.slug === 'delhaize') storeMultiplier = 1.15

      const price = parseFloat((basePrice * storeMultiplier).toFixed(2))
      const pricePerUnit = product.weight
        ? parseFloat((price / (product.weight / 1000)).toFixed(2))
        : null

      await prisma.productPrice.create({
        data: {
          productId: product.id,
          storeId: store.id,
          price,
          pricePerUnit,
          inStock: true,
        },
      })
    }
  }

  console.log('✅ Prix créés')

  // Create some promotions
  console.log('🎉 Création des promotions...')
  const now = new Date()
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)

  // Get some random products for promotions
  const randomProducts = createdProducts.slice(0, 5)

  for (const product of randomProducts) {
    const randomStore = stores[Math.floor(Math.random() * stores.length)]

    await prisma.promotion.create({
      data: {
        productId: product.id,
        storeId: randomStore.id,
        title: '-20% sur ' + product.name,
        description: 'Profitez de cette offre exceptionnelle !',
        discountType: 'PERCENTAGE',
        discountValue: 20,
        validFrom: now,
        validUntil: nextWeek,
        isActive: true,
      },
    })
  }

  console.log('✅ Promotions créées')

  console.log('🌱 Seeding terminé avec succès!')
  console.log('')
  console.log('📊 Résumé:')
  console.log(`   - ${3} utilisateurs`)
  console.log(`   - ${stores.length} enseignes`)
  console.log(`   - ${createdProducts.length} produits`)
  console.log(`   - ${stores.length * createdProducts.length} prix`)
  console.log(`   - ${randomProducts.length} promotions`)
  console.log('')
  console.log('🔐 Comptes de test:')
  console.log('   Admin:   admin@test.com / password123')
  console.log('   Client:  client@test.com / password123')
  console.log('   Shopper: shopper@test.com / password123')
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
