document.addEventListener('alpine:init', () => {
  Alpine.data('products', () => ({
    items: [
      { id: 1, name: "Robusta Brazil", img: "1.jpg", price: 20000 },
      { id: 2, name: "Arabica Blend", img: "2.jpg", price: 25000 },
      { id: 3, name: "Primo Passo", img: "3.jpg", price: 30000 },
      { id: 4, name: "Aceh Gayo", img: "4.jpg", price: 35000 },
      { id: 5, name: "Sumatra mandheling", img: "5.jpg", price: 40000 },
    ],
  }));
 
  Alpine.store('cart', {
    items: [], 
    total: 0,
    quantity: 0,
    add(newItem) {
      // cek apakah ada barang yang sama di cart
      const cartItem = this.items.find((item) => item.id === newItem.id);

      // jika belum ada / cart masih kosong
      if (!cartItem) {
        this.items.push({...newItem, quantity: 1, total: newItem.price });
        this.quantity++;
        this.total += newItem.price;
      } else {
        // jika barang sudah ada, cek apakah barang beda atau sama dengan yang ada di cart
        this.items = this.items.map((item) => {
          // jika barang berbeda
          if (item.id !== newItem.id) {
            return item;
        } else {
          // jika barang sudah ada, tambah jumlah quantity dan totalnya
          item.quantity++;
          item.total = item.price * item.quantity;
          this.quantity++;
          this.total += item.price;
          return item;
        }
        });
      }
    },
    remove(id) {
      // ambil item yang diremove berdasarkan idnya
      const cartItem = this.items.find((item) => item.id === id);

      // jika item lebih dari 1
      if (cartItem.quantity > 1) {
        // terlusuri 1 1
        this.items = this.items.map((item) => {
          // jika bukan barang yang diklik
          if (item.id !== id) {
            return item;
          } else {
            item.quantity--;
            item.total = item.price * item.quantity;
            this.quantity--;
            this.total -= item.price;
            return item;
          }
        })
      } else if (cartItem.quantity === 1) {
        // jika barangnya sisa 1
        this.items = this.items.filter((item) => item.id !== id);
        this.quantity--;
        this.total -= cartItem.price;
      }
    },
  });
});

// form validation
const checkoutButton = document.querySelector('.checkout-button');
checkoutButton.disabled = true;

const form = document.querySelector('#checkoutForm');

form.addEventListener('keyup', function() {
  for(let i = 0; i < form.elements.length; i++) {
    if(form.elements[i].value.length !=0) {
      checkoutButton.classList.remove('disabled');
      checkoutButton.classList.add('disabled');
    } else {
      return false;
    }
  }
  checkoutButton.disabled = false;
  checkoutButton.classList.remove('disabled')
});

// kirim data ketika tombol checkout di klik
checkoutButton.addEventListener('click', function (e) {
  e.preventDefault();
  const formData = new FormData(form);
  const data = new URLSearchParams(formData);
  const objData = Object.fromEntries(data);
  const message = formatMessage(objData);
  window.open('http://wa.me/6285520750192?text=' + encodeURIComponent(message));
});

// Format pesan WhatsApp
const formatMessage = (obj) => {
  const items = JSON.parse(obj.items)
    .map(
      (item) =>
        `- ${item.name} (${item.quantity} x ${rupiah(item.price)}) = ${rupiah(item.total)}`,
    )
    .join('\n');

  return `Data Customer
- Nama: ${obj.name}
- Email: ${obj.email}
- No. HP: ${obj.phone}

Data Pesanan
${items}
Total: ${rupiah(Number(obj.total))}

Pembayaran (DEMO - JANGAN TRANSFER)
- Bank: [BCA] | Rekening: [PALSU - 7771231234] | A.n. ShakaCoffee
- DANA: [PALSU - 08326563232] | A.n. ShakaCoffee
- QR demo tersedia di halaman checkout; saat dipindai hanya menampilkan teks "DEMO ONLY - NOT A PAYMENT" dan bukan QR pembayaran.

Terima kasih.`;
};



// Konversi ke rupiah
  function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
