// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}


// Inisialisasi array orders
let orders = [];

function addOrder(customerName, items) {
  // Hitung total harga dari items
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  
  // Buat objek order baru
  const newOrder = {
    id: generateUniqueId(),
    customerName,
    items,
    totalPrice,
    status: 'Menunggu'
  };
  
  // Tambahkan ke array orders
  orders.push(newOrder);
}

function updateOrderStatus(orderId, status) {
  // Cari order berdasarkan id dan update statusnya
  const orderIndex = orders.findIndex(order => order.id === orderId);
  if (orderIndex !== -1) {
    orders[orderIndex].status = status;
  }
}

function calculateTotalRevenue() {
  // Hitung total revenue dari orders dengan status 'Selesai'
  return orders
    .filter(order => order.status === 'Selesai')
    .reduce((total, order) => total + order.totalPrice, 0);
}

function deleteOrder(id) {
  // Hapus order berdasarkan id
  orders = orders.filter(order => order.id !== id);
}

export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };
