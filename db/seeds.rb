# db/seeds.rb

# 1. Clear out old data so you don't get duplicates if you run this twice
Post.destroy_all

# 2. Add structural sample records
Post.create!([
  { title: "My First React + Rails Post", body: "This is coming live from the Postgres/SQLite database!" },
  { title: "Understanding CORS and API Specs", body: "Configuring the rack-cors gem makes cross-port data delivery work smoothly." },
  { title: "Vite and React Router Integration", body: "Setting up frontend navigation independently from backend logic." }
])

puts "Successfully seeded #{Post.count} posts! 🚀"

puts "🧪 Seeding Heroin shaped decks, Ace, Slappy, Spitfire, and Bones hardware..."

products = [
  # Decks
  { name: "Heroin Mini Mutant 10.5\" Deck", price: 74.99, description: "Classic Heroin shaped deck with custom mutant graphic." },
  { name: "Heroin Swampy Knockoff 10.6\" Deck", price: 79.99, description: "Signature Swampy pro model shape optimized for transitions." },
  { name: "Heroin Wide Bride 10.4\" Deck", price: 74.99, description: "Maximum width stability with a classic squared tail." },
  { name: "Heroin Mini Pickle 9.5\" Deck", price: 69.99, description: "Slightly scaled-down signature egg shape with radical nose/tail tapering." },
  
  # Trucks
  { name: "Slappy ST1 Hollow 9.5\" Trucks (Pair)", price: 58.00, description: "Classic polished finish with maximum grind clearance for slappy transitions." },
  { name: "Slappy ST1 Hollow Inverted 10.0\" Trucks (Pair)", price: 58.00, description: "Classic polished finish with maximum grind clearance for slappy transitions." },
  { name: "Ace AF1 Inverted 80 10.0\" Trucks (Pair)", price: 62.00, description: "Raw aluminum finish with signature loose-turning geometry matching wide setups." },
  
  # Wheels
  { name: "Spitfire Formula Four Conical Full 56mm (99a)", price: 42.00, description: "High performance anti-flatspot urethane with a wide riding surface." },
  { name: "Bones SPF Clear P5 58mm (104a)", price: 39.99, description: "Skatepark Formula urethane built specifically for slick concrete bowls." },
  
  # Accessories
  { name: "Extra-Wide 11\" Perforated Griptape", price: 12.00, description: "Sized specifically to fit shaped decks without piecing tape together." },
  { name: "All-in-One Skateboard T-Tool", price: 12.00, description: "Essential hardware tool for assembly and adjustments." }
]

products.each do |product_attrs|
  Product.create!(product_attrs)
end

puts "✅ Successfully seeded #{Product.count} precise skateboard products!"