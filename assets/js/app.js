/**
 * 9jacart Admin - Bootstrap Template
 * Fully mocked — no real API calls. All data is local.
 */

// ===== Mock Data Store =====
const MockDB = {
  vendors: [
    { vendorId: "VND-001", fullName: "Adebayo Ogunlesi", emailAddress: "adebayo@example.com", phoneNumber: "+234 801 234 5678", businessName: "Ade's Electronics", storeName: "AdeElectro", businessDescription: "Premium electronics and gadgets retailer", address: "15 Marina Road, Lagos Island", isActive: "1", isApproved: "1", isSuspended: "0", createdAt: "2025-11-15T09:30:00Z", updatedAt: "2026-01-20T14:00:00Z" },
    { vendorId: "VND-002", fullName: "Ngozi Okafor", emailAddress: "ngozi@example.com", phoneNumber: "+234 802 345 6789", businessName: "Ngozi Fashion House", storeName: "NgoziFashion", businessDescription: "Trendy African fashion and accessories", address: "22 Allen Avenue, Ikeja", isActive: "1", isApproved: "1", isSuspended: "0", createdAt: "2025-12-01T11:00:00Z", updatedAt: "2026-02-10T09:15:00Z" },
    { vendorId: "VND-003", fullName: "Emeka Nwosu", emailAddress: "emeka@example.com", phoneNumber: "+234 803 456 7890", businessName: "Nwosu Groceries", storeName: "FreshMart", businessDescription: "Fresh groceries and household items", address: "8 Aba Road, Port Harcourt", isActive: "1", isApproved: "0", isSuspended: "0", createdAt: "2026-01-10T08:45:00Z", updatedAt: "2026-01-10T08:45:00Z" },
    { vendorId: "VND-004", fullName: "Fatima Bello", emailAddress: "fatima@example.com", phoneNumber: "+234 804 567 8901", businessName: "Bello Beauty World", storeName: "BelloBeauty", businessDescription: "Beauty products and cosmetics", address: "5 Ahmadu Bello Way, Kaduna", isActive: "0", isApproved: "1", isSuspended: "1", createdAt: "2025-10-20T13:20:00Z", updatedAt: "2026-01-05T10:30:00Z" },
    { vendorId: "VND-005", fullName: "Chinedu Eze", emailAddress: "chinedu@example.com", phoneNumber: "+234 805 678 9012", businessName: "Eze Auto Parts", storeName: "EzeAuto", businessDescription: "Quality auto parts and accessories", address: "12 Enugu Road, Nsukka", isActive: "1", isApproved: "0", isSuspended: "0", createdAt: "2026-02-05T15:10:00Z", updatedAt: "2026-02-05T15:10:00Z" },
    { vendorId: "VND-006", fullName: "Aisha Mohammed", emailAddress: "aisha@example.com", phoneNumber: "+234 806 789 0123", businessName: "Aisha's Kitchen Supplies", storeName: "AishaKitchen", businessDescription: "Kitchen equipment and utensils", address: "30 Maitama Sule Street, Abuja", isActive: "1", isApproved: "1", isSuspended: "0", createdAt: "2025-09-18T10:00:00Z", updatedAt: "2025-12-22T16:45:00Z" },
    { vendorId: "VND-007", fullName: "Tunde Bakare", emailAddress: "tunde@example.com", phoneNumber: "+234 807 890 1234", businessName: "Tunde Tech Hub", storeName: "TundeTech", businessDescription: "Computers, phones, and tech accessories", address: "45 Opebi Road, Ikeja", isActive: "1", isApproved: "0", isSuspended: "0", createdAt: "2026-03-01T07:30:00Z", updatedAt: "2026-03-01T07:30:00Z" },
    { vendorId: "VND-008", fullName: "Blessing Okoro", emailAddress: "blessing@example.com", phoneNumber: "+234 808 901 2345", businessName: "Blessing's Books", storeName: "BlessingBooks", businessDescription: "Books, stationery, and educational materials", address: "10 University Road, Benin City", isActive: "1", isApproved: "1", isSuspended: "0", createdAt: "2025-08-25T12:15:00Z", updatedAt: "2026-01-15T11:20:00Z" },
  ],

  buyers: [
    { buyerId: "BUY-001", fullName: "Oluwaseun Adeyemi", emailAddress: "seun@example.com", phoneNumber: "+234 810 111 2222", address: "7 Victoria Island, Lagos", isActive: "1", createdAt: "2025-12-10T14:30:00Z", updatedAt: "2026-02-15T09:00:00Z" },
    { buyerId: "BUY-002", fullName: "Amina Yusuf", emailAddress: "amina@example.com", phoneNumber: "+234 811 222 3333", address: "14 Gwarimpa, Abuja", isActive: "1", createdAt: "2025-11-22T10:00:00Z", updatedAt: "2026-01-30T16:20:00Z" },
    { buyerId: "BUY-003", fullName: "David Obi", emailAddress: "david@example.com", phoneNumber: "+234 812 333 4444", address: "3 GRA, Enugu", isActive: "0", createdAt: "2026-01-05T08:15:00Z", updatedAt: "2026-02-20T11:45:00Z" },
    { buyerId: "BUY-004", fullName: "Kemi Adekunle", emailAddress: "kemi@example.com", phoneNumber: "+234 813 444 5555", address: "21 Lekki Phase 1, Lagos", isActive: "1", createdAt: "2025-10-18T12:00:00Z", updatedAt: "2026-03-01T10:30:00Z" },
    { buyerId: "BUY-005", fullName: "Ibrahim Musa", emailAddress: "ibrahim@example.com", phoneNumber: "+234 814 555 6666", address: "9 Nassarawa Road, Kano", isActive: "1", createdAt: "2026-02-14T09:30:00Z", updatedAt: "2026-03-05T08:00:00Z" },
    { buyerId: "BUY-006", fullName: "Grace Nwankwo", emailAddress: "grace@example.com", phoneNumber: "+234 815 666 7777", address: "18 Trans Amadi, Port Harcourt", isActive: "1", createdAt: "2025-09-30T15:45:00Z", updatedAt: "2026-01-10T14:00:00Z" },
    { buyerId: "BUY-007", fullName: "Yemi Solade", emailAddress: "yemi@example.com", phoneNumber: "+234 816 777 8888", address: "6 Ring Road, Ibadan", isActive: "0", createdAt: "2026-01-20T11:20:00Z", updatedAt: "2026-02-28T13:00:00Z" },
  ],

  orders: [
    { orderNo: "ORD-10001", createdAt: "2026-03-10 14:30", customerName: "Oluwaseun Adeyemi", customerEmail: "seun@example.com", customerPhone: "+234 810 111 2222", totalAmount: 75000, paymentStatus: "paid", status: "COMPLETED", paymentMethod: "card", vendorEarnings: 63750, commission: 11250, totalItemsCount: 3, shippingFee: 2500, paymentReference: "PAY_ref_abc123", uniqueVendorsCount: 2, vendorsFees: 1500 },
    { orderNo: "ORD-10002", createdAt: "2026-03-09 09:15", customerName: "Amina Yusuf", customerEmail: "amina@example.com", customerPhone: "+234 811 222 3333", totalAmount: 45000, paymentStatus: "paid", status: "CONFIRMED", paymentMethod: "bank_transfer", vendorEarnings: 38250, commission: 6750, totalItemsCount: 2, shippingFee: 1500, paymentReference: "PAY_ref_def456", uniqueVendorsCount: 1, vendorsFees: 800 },
    { orderNo: "ORD-10003", createdAt: "2026-03-08 16:45", customerName: "David Obi", customerEmail: "david@example.com", customerPhone: "+234 812 333 4444", totalAmount: 120000, paymentStatus: "pending", status: "PENDING", paymentMethod: "card", vendorEarnings: 102000, commission: 18000, totalItemsCount: 5, shippingFee: 3000, paymentReference: "PAY_ref_ghi789", uniqueVendorsCount: 3, vendorsFees: 2400 },
    { orderNo: "ORD-10004", createdAt: "2026-03-07 11:20", customerName: "Kemi Adekunle", customerEmail: "kemi@example.com", customerPhone: "+234 813 444 5555", totalAmount: 32000, paymentStatus: "paid", status: "COMPLETED", paymentMethod: "card", vendorEarnings: 27200, commission: 4800, totalItemsCount: 1, shippingFee: 1000, paymentReference: "PAY_ref_jkl012", uniqueVendorsCount: 1, vendorsFees: 500 },
    { orderNo: "ORD-10005", createdAt: "2026-03-06 08:00", customerName: "Ibrahim Musa", customerEmail: "ibrahim@example.com", customerPhone: "+234 814 555 6666", totalAmount: 89000, paymentStatus: "failed", status: "CANCELED", paymentMethod: "bank_transfer", vendorEarnings: 0, commission: 0, totalItemsCount: 4, shippingFee: 2000, paymentReference: "PAY_ref_mno345", uniqueVendorsCount: 2, vendorsFees: 0 },
    { orderNo: "ORD-10006", createdAt: "2026-03-05 13:00", customerName: "Grace Nwankwo", customerEmail: "grace@example.com", customerPhone: "+234 815 666 7777", totalAmount: 56000, paymentStatus: "paid", status: "COMPLETED", paymentMethod: "cash", vendorEarnings: 47600, commission: 8400, totalItemsCount: 2, shippingFee: 1500, paymentReference: "PAY_ref_pqr678", uniqueVendorsCount: 1, vendorsFees: 700 },
    { orderNo: "ORD-10007", createdAt: "2026-03-04 17:30", customerName: "Yemi Solade", customerEmail: "yemi@example.com", customerPhone: "+234 816 777 8888", totalAmount: 15000, paymentStatus: "refunded", status: "RETURNED", paymentMethod: "card", vendorEarnings: 0, commission: 0, totalItemsCount: 1, shippingFee: 500, paymentReference: "PAY_ref_stu901", uniqueVendorsCount: 1, vendorsFees: 0 },
    { orderNo: "ORD-10008", createdAt: "2026-03-03 10:45", customerName: "Oluwaseun Adeyemi", customerEmail: "seun@example.com", customerPhone: "+234 810 111 2222", totalAmount: 200000, paymentStatus: "paid", status: "CONFIRMED", paymentMethod: "card", vendorEarnings: 170000, commission: 30000, totalItemsCount: 8, shippingFee: 5000, paymentReference: "PAY_ref_vwx234", uniqueVendorsCount: 4, vendorsFees: 3200 },
    { orderNo: "ORD-10009", createdAt: "2026-03-02 07:20", customerName: "Amina Yusuf", customerEmail: "amina@example.com", customerPhone: "+234 811 222 3333", totalAmount: 28000, paymentStatus: "paid", status: "PENDING", paymentMethod: "bank_transfer", vendorEarnings: 23800, commission: 4200, totalItemsCount: 2, shippingFee: 1000, paymentReference: "PAY_ref_yza567", uniqueVendorsCount: 1, vendorsFees: 600 },
    { orderNo: "ORD-10010", createdAt: "2026-03-01 15:10", customerName: "David Obi", customerEmail: "david@example.com", customerPhone: "+234 812 333 4444", totalAmount: 67000, paymentStatus: "paid", status: "COMPLETED", paymentMethod: "card", vendorEarnings: 56950, commission: 10050, totalItemsCount: 3, shippingFee: 2000, paymentReference: "PAY_ref_bcd890", uniqueVendorsCount: 2, vendorsFees: 1400 },
    { orderNo: "ORD-10011", createdAt: "2026-02-28 12:00", customerName: "Kemi Adekunle", customerEmail: "kemi@example.com", customerPhone: "+234 813 444 5555", totalAmount: 41000, paymentStatus: "paid", status: "COMPLETED", paymentMethod: "cash", vendorEarnings: 34850, commission: 6150, totalItemsCount: 2, shippingFee: 1200, paymentReference: "PAY_ref_efg123", uniqueVendorsCount: 1, vendorsFees: 500 },
    { orderNo: "ORD-10012", createdAt: "2026-02-27 09:45", customerName: "Grace Nwankwo", customerEmail: "grace@example.com", customerPhone: "+234 815 666 7777", totalAmount: 93000, paymentStatus: "pending", status: "PENDING", paymentMethod: "card", vendorEarnings: 79050, commission: 13950, totalItemsCount: 4, shippingFee: 3000, paymentReference: "PAY_ref_hij456", uniqueVendorsCount: 3, vendorsFees: 2100 },
  ],

  businessCategories: [
    { id: "BC-001", name: "Electronics & Gadgets", description: "Phones, laptops, accessories, and electronic devices", createdAt: "2025-06-15T10:00:00Z" },
    { id: "BC-002", name: "Fashion & Clothing", description: "Men's, women's, and children's fashion items", createdAt: "2025-06-15T10:05:00Z" },
    { id: "BC-003", name: "Food & Groceries", description: "Fresh food, groceries, and packaged items", createdAt: "2025-07-01T08:30:00Z" },
    { id: "BC-004", name: "Beauty & Health", description: "Skincare, cosmetics, and health products", createdAt: "2025-07-10T14:20:00Z" },
    { id: "BC-005", name: "Home & Kitchen", description: "Furniture, kitchen equipment, and home decor", createdAt: "2025-08-05T09:15:00Z" },
    { id: "BC-006", name: "Automotive", description: "Auto parts, accessories, and car care products", createdAt: "2025-08-20T11:00:00Z" },
    { id: "BC-007", name: "Books & Stationery", description: "Books, office supplies, and educational materials", createdAt: "2025-09-01T13:45:00Z" },
  ],

  productCategories: [
    { id: "PC-001", name: "Smartphones", description: "Mobile phones and accessories", businessCategoryId: "BC-001", createdAt: "2025-07-01T10:00:00Z" },
    { id: "PC-002", name: "Laptops", description: "Laptops and computing accessories", businessCategoryId: "BC-001", createdAt: "2025-07-01T10:05:00Z" },
    { id: "PC-003", name: "Men's Clothing", description: "Shirts, trousers, and suits", businessCategoryId: "BC-002", createdAt: "2025-07-15T09:00:00Z" },
    { id: "PC-004", name: "Women's Clothing", description: "Dresses, skirts, and blouses", businessCategoryId: "BC-002", createdAt: "2025-07-15T09:05:00Z" },
    { id: "PC-005", name: "Fresh Produce", description: "Fruits, vegetables, and fresh items", businessCategoryId: "BC-003", createdAt: "2025-08-01T08:00:00Z" },
    { id: "PC-006", name: "Skincare", description: "Creams, serums, and moisturizers", businessCategoryId: "BC-004", createdAt: "2025-08-10T11:30:00Z" },
    { id: "PC-007", name: "Cookware", description: "Pots, pans, and cooking utensils", businessCategoryId: "BC-005", createdAt: "2025-09-01T10:00:00Z" },
    { id: "PC-008", name: "Car Parts", description: "Engine parts, brakes, and filters", businessCategoryId: "BC-006", createdAt: "2025-09-15T14:00:00Z" },
    { id: "PC-009", name: "Textbooks", description: "Academic and educational textbooks", businessCategoryId: "BC-007", createdAt: "2025-10-01T09:00:00Z" },
    { id: "PC-010", name: "Headphones & Audio", description: "Earbuds, headphones, and speakers", businessCategoryId: "BC-001", createdAt: "2025-10-10T12:00:00Z" },
    { id: "PC-011", name: "Makeup", description: "Foundation, lipstick, and eyeshadow", businessCategoryId: "BC-004", createdAt: "2025-10-20T15:00:00Z" },
  ],

  contacts: [
    { id: "CON-001", fullName: "John Doe", email: "john@example.com", phoneNumber: "+234 901 000 1111", subject: "Partnership Inquiry", message: "I would like to discuss a potential partnership with 9jacart for our retail chain.", createdAt: "2026-03-10T10:00:00Z" },
    { id: "CON-002", fullName: "Mary Johnson", email: "mary@example.com", phoneNumber: "+234 902 000 2222", subject: "Payment Issue", message: "I had an issue with my payment being double charged. Order #ORD-10003. Please help resolve.", createdAt: "2026-03-09T14:30:00Z" },
    { id: "CON-003", fullName: "Peter Williams", email: "peter@example.com", phoneNumber: "+234 903 000 3333", subject: "Account Access", message: "I cannot access my vendor account. It seems to be locked. My vendor ID is VND-004.", createdAt: "2026-03-08T09:15:00Z" },
    { id: "CON-004", fullName: "Sarah Ahmed", email: "sarah@example.com", phoneNumber: "+234 904 000 4444", subject: "Feedback", message: "Great platform! The delivery was fast and the product quality was excellent.", createdAt: "2026-03-07T16:00:00Z" },
    { id: "CON-005", fullName: "Michael Okonkwo", email: "michael@example.com", phoneNumber: "+234 905 000 5555", subject: "Return Request", message: "I need to return a product I received. It was damaged during shipping.", createdAt: "2026-03-06T11:45:00Z" },
    { id: "CON-006", fullName: "Linda Afolabi", email: "linda@example.com", phoneNumber: "+234 906 000 6666", subject: "Vendor Application Status", message: "I submitted my vendor application 2 weeks ago. Can you provide an update on the status?", createdAt: "2026-03-05T08:30:00Z" },
  ],

  waitlist: [
    { id: "WL-001", businessName: "Ola's Furniture", fullName: "Olabisi Adewale", email: "ola@example.com", phoneNumber: "+234 920 111 0001", businessType: "Furniture & Decor", location: "Surulere, Lagos", createdAt: "2026-03-10T08:00:00Z" },
    { id: "WL-002", businessName: "Mama's Kitchen", fullName: "Folake Ogundimu", email: "folake@example.com", phoneNumber: "+234 920 222 0002", businessType: "Food & Catering", location: "Wuse, Abuja", createdAt: "2026-03-09T11:30:00Z" },
    { id: "WL-003", businessName: "Naija Sneakers", fullName: "Damilola Ogunyemi", email: "dami@example.com", phoneNumber: "+234 920 333 0003", businessType: "Footwear", location: "Yaba, Lagos", createdAt: "2026-03-08T15:00:00Z" },
    { id: "WL-004", businessName: "Green Farm Organics", fullName: "Chisom Ibe", email: "chisom@example.com", phoneNumber: "+234 920 444 0004", businessType: "Agriculture", location: "Owerri, Imo", createdAt: "2026-03-07T09:20:00Z" },
    { id: "WL-005", businessName: "Bright Kids Toys", fullName: "Uche Nnamdi", email: "uche@example.com", phoneNumber: "+234 920 555 0005", businessType: "Children & Toys", location: "Trans Ekulu, Enugu", createdAt: "2026-03-06T13:45:00Z" },
  ],

  tickets: [
    { ticketId: "TKT-001", subject: "Order not delivered", status: "open", buyerName: "Oluwaseun Adeyemi", email: "seun@example.com", type: "buyer", createdAt: "2026-03-09T10:00:00Z" },
    { ticketId: "TKT-002", subject: "Wrong item received", status: "open", buyerName: "Amina Yusuf", email: "amina@example.com", type: "buyer", createdAt: "2026-03-08T14:00:00Z" },
    { ticketId: "TKT-003", subject: "Refund not processed", status: "closed", buyerName: "David Obi", email: "david@example.com", type: "buyer", createdAt: "2026-03-05T09:30:00Z" },
    { ticketId: "TKT-004", subject: "Product listing issue", status: "open", vendorName: "Adebayo Ogunlesi", email: "adebayo@example.com", type: "vendor", createdAt: "2026-03-09T11:00:00Z" },
    { ticketId: "TKT-005", subject: "Payout delay", status: "open", vendorName: "Ngozi Okafor", email: "ngozi@example.com", type: "vendor", createdAt: "2026-03-08T16:30:00Z" },
    { ticketId: "TKT-006", subject: "Store verification", status: "closed", vendorName: "Blessing Okoro", email: "blessing@example.com", type: "vendor", createdAt: "2026-03-04T08:00:00Z" },
    { ticketId: "TKT-007", subject: "Shipping fee question", status: "open", buyerName: "Kemi Adekunle", email: "kemi@example.com", type: "buyer", createdAt: "2026-03-07T12:15:00Z" },
    { ticketId: "TKT-008", subject: "Bulk order discount", status: "open", vendorName: "Tunde Bakare", email: "tunde@example.com", type: "vendor", createdAt: "2026-03-06T10:00:00Z" },
  ],

  ticketMessages: {
    "TKT-001": [
      { id: "MSG-001", message: "Hello, I placed an order 5 days ago and it hasn't been delivered yet. Order #ORD-10003.", senderType: "buyer", createdAt: "2026-03-09T10:00:00Z" },
      { id: "MSG-002", message: "Thank you for reaching out. Let me check the status of your order right away.", senderType: "admin", createdAt: "2026-03-09T10:15:00Z" },
      { id: "MSG-003", message: "Your order is currently being processed by the vendor. Expected delivery is within 2 days.", senderType: "admin", createdAt: "2026-03-09T10:20:00Z" },
    ],
    "TKT-002": [
      { id: "MSG-004", message: "I ordered a blue dress but received a red one instead. Please help.", senderType: "buyer", createdAt: "2026-03-08T14:00:00Z" },
      { id: "MSG-005", message: "We apologize for the mix-up. We'll arrange a pickup and send the correct item.", senderType: "admin", createdAt: "2026-03-08T14:30:00Z" },
    ],
    "TKT-003": [
      { id: "MSG-006", message: "My refund for returned order #ORD-10007 hasn't been processed yet.", senderType: "buyer", createdAt: "2026-03-05T09:30:00Z" },
      { id: "MSG-007", message: "The refund has been initiated. It should reflect in 3-5 business days.", senderType: "admin", createdAt: "2026-03-05T10:00:00Z" },
      { id: "MSG-008", message: "I received the refund. Thank you!", senderType: "buyer", createdAt: "2026-03-07T11:00:00Z" },
    ],
    "TKT-004": [
      { id: "MSG-009", message: "I'm unable to add images to my product listings. The upload keeps failing.", senderType: "vendor", createdAt: "2026-03-09T11:00:00Z" },
      { id: "MSG-010", message: "Please make sure images are under 5MB and in JPG/PNG format. Try clearing your browser cache.", senderType: "admin", createdAt: "2026-03-09T11:30:00Z" },
    ],
    "TKT-005": [
      { id: "MSG-011", message: "My weekly payout hasn't arrived yet. It's been 10 days.", senderType: "vendor", createdAt: "2026-03-08T16:30:00Z" },
    ],
    "TKT-006": [
      { id: "MSG-012", message: "How long does store verification take?", senderType: "vendor", createdAt: "2026-03-04T08:00:00Z" },
      { id: "MSG-013", message: "Verification typically takes 2-3 business days. Your store has been verified!", senderType: "admin", createdAt: "2026-03-04T16:00:00Z" },
    ],
    "TKT-007": [
      { id: "MSG-014", message: "Why is the shipping fee so high for my area?", senderType: "buyer", createdAt: "2026-03-07T12:15:00Z" },
    ],
    "TKT-008": [
      { id: "MSG-015", message: "Can I offer bulk order discounts to buyers?", senderType: "vendor", createdAt: "2026-03-06T10:00:00Z" },
      { id: "MSG-016", message: "Yes! You can set bulk pricing in your product settings under the 'Pricing' tab.", senderType: "admin", createdAt: "2026-03-06T10:45:00Z" },
    ],
  },

  commission: { id: "COMM-001", platformCommission: "15", createdAt: "2025-06-01T00:00:00Z", updatedAt: "2026-02-15T10:00:00Z" },
};

// ===== Auth Store (mock — no real JWT) =====
const Auth = {
  getToken() {
    return localStorage.getItem("auth_token");
  },
  getUser() {
    const user = localStorage.getItem("auth_user");
    return user ? JSON.parse(user) : null;
  },
  setAuth(token, user) {
    localStorage.setItem("auth_token", token);
    localStorage.setItem("auth_user", JSON.stringify(user));
  },
  logout() {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    window.location.href = getBasePath() + "index.html";
  },
  isAuthenticated() {
    return !!localStorage.getItem("auth_token");
  },
  checkAndRedirect() {
    if (!this.isAuthenticated()) {
      this.logout();
    }
  },
};

// ===== Utility: Determine base path =====
function getBasePath() {
  const path = window.location.pathname;
  if (path.includes("/pages/")) return "../";
  return "./";
}

function getPagePath(page) {
  const base = getBasePath();
  if (page === "index.html" || page === "login") return base + "index.html";
  return base + "pages/" + page;
}

// ===== Helper: simulate async =====
function mockAsync(data) {
  return new Promise((resolve) => setTimeout(() => resolve(data), 150));
}

function paginate(array, page, perPage) {
  const totalItems = array.length;
  const totalPages = Math.ceil(totalItems / perPage) || 1;
  const start = (page - 1) * perPage;
  const data = array.slice(start, start + perPage);
  return { data, pagination: { page, perPage, totalItems, totalPages } };
}

// ===== Mock API Service =====
const API = {
  // Auth
  async login(email, password) {
    await mockAsync(null);
    if (!email || !password) throw new Error("Email and password are required.");
    // Accept any credentials for demo
    const user = { id: "user-1", email, name: email.split("@")[0] };
    Auth.setAuth("mock-token-9jacart-admin", user);
    return { token: "mock-token-9jacart-admin" };
  },

  // Overview
  async getOverviewStats() {
    return mockAsync({
      data: {
        totalVendors: MockDB.vendors.length,
        completedOrders: MockDB.orders.filter((o) => o.status === "COMPLETED").length,
        adminMessagesCount: MockDB.tickets.length,
        buyerMessagesCount: MockDB.contacts.length,
      },
    });
  },

  // Contacts
  async getContacts(page = 1, perPage = 20) {
    return mockAsync(paginate(MockDB.contacts, page, perPage));
  },
  async getContact(id) {
    const item = MockDB.contacts.find((c) => c.id === id);
    return mockAsync({ data: item || MockDB.contacts[0] });
  },

  // Waitlist
  async getWaitlist(page = 1, perPage = 20) {
    return mockAsync(paginate(MockDB.waitlist, page, perPage));
  },
  async getWaitlistEntry(id) {
    const item = MockDB.waitlist.find((w) => w.id === id);
    return mockAsync({ data: item || MockDB.waitlist[0] });
  },

  // Vendor Signups
  async getVendorSignups() {
    return mockAsync({ data: [...MockDB.vendors] });
  },
  async getVendorSignup(vendorId) {
    const v = MockDB.vendors.find((v) => v.vendorId === vendorId);
    return mockAsync({ data: v || MockDB.vendors[0] });
  },
  async toggleVendorStatus(vendorId) {
    const v = MockDB.vendors.find((v) => v.vendorId === vendorId);
    if (v) v.isActive = v.isActive === "1" ? "0" : "1";
    return mockAsync({ data: { message: "Status toggled" } });
  },
  async approveVendor(vendorId) {
    const v = MockDB.vendors.find((v) => v.vendorId === vendorId);
    if (v) v.isApproved = "1";
    return mockAsync({ data: { message: "Vendor approved" } });
  },
  async suspendVendor(vendorId, data) {
    const v = MockDB.vendors.find((v) => v.vendorId === vendorId);
    if (v) v.isSuspended = "1";
    return mockAsync({ data: { message: "Vendor suspended" } });
  },
  async reinstateVendor(vendorId) {
    const v = MockDB.vendors.find((v) => v.vendorId === vendorId);
    if (v) v.isSuspended = "0";
    return mockAsync({ data: { message: "Vendor reinstated" } });
  },

  // Buyer Signups
  async getBuyerSignups() {
    return mockAsync({ data: [...MockDB.buyers] });
  },
  async getBuyerSignup(buyerId) {
    const b = MockDB.buyers.find((b) => b.buyerId === buyerId);
    return mockAsync({ data: b || MockDB.buyers[0] });
  },
  async toggleBuyerStatus(buyerId) {
    const b = MockDB.buyers.find((b) => b.buyerId === buyerId);
    if (b) b.isActive = b.isActive === "1" ? "0" : "1";
    return mockAsync({ data: { message: "Status toggled" } });
  },

  // Orders
  async getOrders(query = {}) {
    let filtered = [...MockDB.orders];

    if (query.status) {
      filtered = filtered.filter((o) => o.status === query.status);
    }
    if (query.customerName) {
      const q = query.customerName.toLowerCase();
      filtered = filtered.filter((o) => o.customerName.toLowerCase().includes(q));
    }
    if (query.orderNo) {
      const q = query.orderNo.toLowerCase();
      filtered = filtered.filter((o) => o.orderNo.toLowerCase().includes(q));
    }
    if (query.paymentMethod) {
      filtered = filtered.filter((o) => o.paymentMethod === query.paymentMethod);
    }
    if (query.sortBy === "oldest") {
      filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    const page = query.page || 1;
    const perPage = query.perPage || 10;
    return mockAsync(paginate(filtered, page, perPage));
  },

  async getOrdersSummary() {
    const orders = MockDB.orders;
    return mockAsync({
      data: {
        totalOrders: orders.length,
        deliveredOrders: orders.filter((o) => o.status === "COMPLETED").length,
        returnedOrders: orders.filter((o) => o.status === "RETURNED").length,
        cancelledOrders: orders.filter((o) => o.status === "CANCELED").length,
      },
    });
  },

  async updateOrderStatus(orderNo, status) {
    const order = MockDB.orders.find((o) => o.orderNo === orderNo);
    if (order) order.status = status;
    return mockAsync({ data: { message: "Status updated", order } });
  },

  async getOrderItems(orderId) {
    return mockAsync({ data: { items: [] } });
  },

  // Business Categories
  async getBusinessCategories() {
    return mockAsync({ data: [...MockDB.businessCategories] });
  },
  async getBusinessCategory(id) {
    const c = MockDB.businessCategories.find((c) => c.id === id);
    return mockAsync({ data: c || MockDB.businessCategories[0] });
  },
  async createBusinessCategory(data) {
    const newCat = { id: "BC-" + String(MockDB.businessCategories.length + 1).padStart(3, "0"), ...data, createdAt: new Date().toISOString() };
    MockDB.businessCategories.push(newCat);
    return mockAsync({ data: newCat });
  },
  async updateBusinessCategory(id, data) {
    const c = MockDB.businessCategories.find((c) => c.id === id);
    if (c) { c.name = data.name; c.description = data.description; }
    return mockAsync({ data: c });
  },
  async deleteBusinessCategory(id) {
    const idx = MockDB.businessCategories.findIndex((c) => c.id === id);
    if (idx !== -1) MockDB.businessCategories.splice(idx, 1);
    return mockAsync({ data: { message: "Deleted" } });
  },

  // Product Categories
  async getProductCategories(page = 1, perPage = 20) {
    return mockAsync(paginate(MockDB.productCategories, page, perPage));
  },
  async createProductCategory(data) {
    const newCat = { id: "PC-" + String(MockDB.productCategories.length + 1).padStart(3, "0"), ...data, createdAt: new Date().toISOString() };
    MockDB.productCategories.push(newCat);
    return mockAsync({ data: newCat });
  },
  async updateProductCategory(id, data) {
    const c = MockDB.productCategories.find((c) => c.id === id);
    if (c) { c.name = data.name; c.description = data.description; }
    return mockAsync({ data: c });
  },
  async deleteProductCategory(id) {
    const idx = MockDB.productCategories.findIndex((c) => c.id === id);
    if (idx !== -1) MockDB.productCategories.splice(idx, 1);
    return mockAsync({ data: { message: "Deleted" } });
  },

  // Commission
  async getCommission() {
    return mockAsync({ data: { ...MockDB.commission } });
  },
  async updateCommission(data) {
    MockDB.commission.platformCommission = String(data.platformShare);
    MockDB.commission.updatedAt = new Date().toISOString();
    return mockAsync({ data: { message: "Commission updated" } });
  },

  // Tickets / Messages
  async getTickets(page = 1, perPage = 10, search = "", type = "") {
    let tickets = [...MockDB.tickets];
    if (type) tickets = tickets.filter((t) => t.type === type);
    if (search) {
      const q = search.toLowerCase();
      tickets = tickets.filter(
        (t) =>
          (t.subject || "").toLowerCase().includes(q) ||
          (t.buyerName || "").toLowerCase().includes(q) ||
          (t.vendorName || "").toLowerCase().includes(q) ||
          (t.email || "").toLowerCase().includes(q)
      );
    }
    const result = paginate(tickets, page, perPage);
    return mockAsync({ data: { tickets: result.data, pagination: result.pagination } });
  },

  async getTicketMessages(ticketId) {
    const messages = MockDB.ticketMessages[ticketId] || [];
    const ticket = MockDB.tickets.find((t) => t.ticketId === ticketId) || {};
    return mockAsync({ data: { ticket, messages } });
  },

  async replyToTicket(ticketId, message) {
    if (!MockDB.ticketMessages[ticketId]) MockDB.ticketMessages[ticketId] = [];
    MockDB.ticketMessages[ticketId].push({
      id: "MSG-" + Date.now(),
      message,
      senderType: "admin",
      createdAt: new Date().toISOString(),
    });
    return mockAsync({ data: { message: "Reply sent" } });
  },

  // Notifications
  async getNotifications(page = 1, perPage = 10) {
    return mockAsync({ data: { notifications: [], pagination: { page: 1, totalPages: 1 } } });
  },
  async markNotificationRead(id) {
    return mockAsync({ data: { message: "Read" } });
  },
};

// ===== Sidebar Renderer =====
function renderSidebar(activePage) {
  const user = Auth.getUser();
  const navItems = [
    { name: "Overview", href: "dashboard.html", icon: "bi-grid-1x2" },
    { name: "Vendors SignUp", href: "vendor-signups.html", icon: "bi-person-plus" },
    { name: "Buyer Sign ups", href: "buyer-signups.html", icon: "bi-person-check" },
    { name: "Business Categories", href: "business-categories.html", icon: "bi-tag" },
    { name: "Product Categories", href: "product-categories.html", icon: "bi-box-seam" },
    { name: "Orders", href: "orders.html", icon: "bi-box" },
    { name: "Buyer Messages", href: "buyer-messages.html", icon: "bi-envelope" },
    { name: "Vendor Messages", href: "vendor-messages.html", icon: "bi-shop" },
    { name: "Commission Change", href: "commission.html", icon: "bi-percent" },
    { name: "Waitlist", href: "waitlist.html", icon: "bi-people" },
    { name: "Contacts", href: "contacts.html", icon: "bi-chat-square-text" },
  ];

  const navHtml = navItems
    .map((item) => {
      const isActive = activePage === item.href;
      return `
      <li class="nav-item">
        <a class="nav-link ${isActive ? "active" : ""}" href="${getPagePath(item.href)}">
          <span><i class="bi ${item.icon}"></i> ${item.name}</span>
        </a>
      </li>`;
    })
    .join("");

  const sidebarHtml = `
    <div class="sidebar-header">
      <h1>9jacart Admin</h1>
      <button class="btn btn-sm btn-close-sidebar" onclick="toggleSidebar()">
        <i class="bi bi-x-lg"></i>
      </button>
    </div>
    <nav class="sidebar-nav">
      <ul class="nav flex-column">
        ${navHtml}
      </ul>
    </nav>
    <div class="sidebar-footer">
      ${
        user
          ? `<div class="user-info">
              <div class="user-name">${user.name || ""}</div>
              <div class="user-email">${user.email || ""}</div>
            </div>`
          : ""
      }
      <button class="btn-logout" onclick="Auth.logout()">
        <i class="bi bi-box-arrow-left"></i> Logout
      </button>
    </div>
  `;

  const sidebar = document.getElementById("sidebar");
  if (sidebar) sidebar.innerHTML = sidebarHtml;
}

// ===== Sidebar Toggle =====
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const backdrop = document.getElementById("sidebarBackdrop");
  sidebar.classList.toggle("show");
  backdrop.classList.toggle("show");
}

// ===== Toast Notification =====
function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container position-fixed top-0 end-0 p-3";
    container.style.zIndex = "1090";
    document.body.appendChild(container);
  }

  const bgClass = type === "error" ? "bg-danger" : type === "warning" ? "bg-warning" : "bg-success";

  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-white ${bgClass} border-0`;
  toast.setAttribute("role", "alert");
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  container.appendChild(toast);
  const bsToast = new bootstrap.Toast(toast, { delay: 4000 });
  bsToast.show();
  toast.addEventListener("hidden.bs.toast", () => toast.remove());
}

// ===== Utility Functions =====
function formatMoney(value) {
  return "\u20A6" + Number(value ?? 0).toLocaleString();
}

function formatLabel(value) {
  if (!value) return "N/A";
  return String(value).replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatDate(dateStr) {
  if (!dateStr) return "N/A";
  return new Date(dateStr).toLocaleDateString();
}

function formatDateTime(dateStr) {
  if (!dateStr) return "N/A";
  const d = new Date(dateStr);
  return d.toLocaleDateString() + " " + d.toLocaleTimeString();
}

function getUrlParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

function statusBadgeClass(status) {
  const s = String(status).toLowerCase();
  if (s === "active" || s === "1" || s === "completed" || s === "paid") return "badge-active";
  if (s === "inactive" || s === "0" || s === "canceled" || s === "failed") return "badge-inactive";
  if (s === "approved") return "badge-approved";
  if (s === "pending") return "badge-pending";
  if (s === "suspended") return "badge-suspended";
  if (s === "confirmed" || s === "order_confirmed") return "badge-confirmed";
  if (s === "returned") return "badge-returned";
  if (s === "refunded") return "badge-refunded";
  return "bg-secondary text-white";
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}

// CSV Export
function downloadCSV(csvContent, filename) {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

// Pagination renderer
function renderPagination(currentPage, totalPages, onPageChange) {
  if (totalPages <= 1) return "";

  let html = '<nav><ul class="pagination pagination-sm justify-content-end mb-0">';
  html += `<li class="page-item ${currentPage === 1 ? "disabled" : ""}">
    <a class="page-link" href="#" onclick="${onPageChange}(${currentPage - 1}); return false;">&laquo;</a>
  </li>`;

  for (let i = 1; i <= totalPages; i++) {
    html += `<li class="page-item ${i === currentPage ? "active" : ""}">
      <a class="page-link" href="#" onclick="${onPageChange}(${i}); return false;">${i}</a>
    </li>`;
  }

  html += `<li class="page-item ${currentPage === totalPages ? "disabled" : ""}">
    <a class="page-link" href="#" onclick="${onPageChange}(${currentPage + 1}); return false;">&raquo;</a>
  </li>`;
  html += "</ul></nav>";
  return html;
}

// ===== Init Dashboard Page =====
function initDashboardPage(activePage) {
  Auth.checkAndRedirect();
  renderSidebar(activePage);

  const toggleBtn = document.getElementById("sidebarToggle");
  const backdrop = document.getElementById("sidebarBackdrop");
  if (toggleBtn) toggleBtn.addEventListener("click", toggleSidebar);
  if (backdrop) backdrop.addEventListener("click", toggleSidebar);
}
