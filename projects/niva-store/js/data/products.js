window.Niva = window.Niva || {};

const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;
window.Niva.Data = {
  products: [
    { id: "soft-knit", name: "The Soft Knit", category: "Clothing", price: 2490, oldPrice: 2990, badge: "A little favourite", rating: "4.9", reviews: 38, image: photo("photo-1576566588028-4147f3842f27"), video: null, description: "Your reach-for-it-again layer. A relaxed, easy knit with a soft hand feel and just the right amount of room.", sizes: ["XS", "S", "M", "L", "XL"] },
    { id: "everyday-tote", name: "Everyday Tote", category: "Accessories", price: 1890, badge: "Made for more", rating: "4.8", reviews: 24, image: photo("photo-1590874103328-eac38a683ce7"), description: "Room for the day, and then a little more. A sturdy everyday carryall with comfortable shoulder straps." },
    { id: "weekend-shirt", name: "Weekend Shirt", category: "Clothing", price: 2190, badge: "Easy does it", rating: "4.9", reviews: 31, image: photo("photo-1598033129183-c4f50c736f10"), description: "An easy, lived-in shape for slow mornings and long lunches. Relaxed fit, soft collar, and a useful pocket.", sizes: ["XS", "S", "M", "L", "XL"] },
    { id: "little-vase", name: "Little Sunday Vase", category: "Home", price: 990, badge: "Small joy", rating: "4.7", reviews: 19, image: photo("photo-1578500494198-246f612d3b3d"), description: "A lovely home for a stem from the garden. Each vase has a gently varied, handmade finish." },
    { id: "everyday-watch", name: "The Everyday Watch", category: "Accessories", price: 3290, oldPrice: 3790, badge: "Just right", rating: "4.8", reviews: 17, image: photo("photo-1523275335684-37898b6baf30"), description: "A clean, easy-to-wear everyday timepiece with a calm, considered look." },
    { id: "soft-throw", name: "Sunday Soft Throw", category: "Home", price: 2790, badge: "Stay awhile", rating: "5.0", reviews: 12, image: photo("photo-1600210492486-724fe5c67fb0"), description: "For one more chapter and slow afternoons. A soft, generous throw that feels at home anywhere." },
    { id: "daylight-sneakers", name: "Daylight Sneakers", category: "Clothing", price: 2990, badge: "Go at your pace", rating: "4.8", reviews: 26, image: photo("photo-1542291026-7eec264c27ff"), description: "A comfortable, light-on-your-feet pair for a full day out. Easy to style and always ready to go.", sizes: ["36", "37", "38", "39", "40", "41"] },
    { id: "weekend-cap", name: "Easy Weekend Cap", category: "Accessories", price: 890, badge: "Out the door", rating: "4.7", reviews: 15, image: photo("photo-1588850561407-ed78c282e89b"), description: "A soft, adjustable cap for bright days and bad-hair days. A simple finishing touch." }
  ],
  find(id) { return window.Niva.Data.products.find((product) => product.id === id); }
};
