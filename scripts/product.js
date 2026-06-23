// Get product data from URL query parameters
function getProductData() {
    const params = new URLSearchParams(window.location.search);
    return {
        name: params.get('name') || 'Unknown Product',
        desc: params.get('desc') || 'No description',
        amount: params.get('amount') || '0',
        img: params.get('img') || '',
    };
}

// Display product information
function displayProduct() {
    const product = getProductData();
    
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productDesc').textContent = product.desc;
    document.getElementById('productPrice').textContent = `₹${product.amount}`;
    document.getElementById('productImage').src = product.img;
    document.getElementById('productImage').alt = product.name;
    
    document.getElementById('modalItemName').textContent = product.name;
    document.getElementById('modalItemPrice').textContent = `₹${product.amount}`;
}

// Show toaster notification
function showToaster(message, duration = 3000) {
    const toaster = document.getElementById('toaster');
    toaster.textContent = message;
    toaster.classList.add('show');
    
    setTimeout(() => {
        toaster.classList.remove('show');
    }, duration);
}

// Initialize event listeners
function initializeEventListeners() {
    // Buy Now button
    document.getElementById('buyNowBtn').addEventListener('click', () => {
        document.getElementById('orderFormModal').classList.remove('hidden');
    });
    
    // Modal close button
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal-overlay').classList.add('hidden');
        });
    });
    
    // Order form submission
    document.getElementById('orderForm').addEventListener('submit', (e) => {
        e.preventDefault();
        handleOrderSubmit();
    });
    
    // Complete button
    document.getElementById('completeBtn').addEventListener('click', () => {
        document.getElementById('qrModal').classList.add('hidden');
        showToaster('✅ Order place successfully');
        
        // Redirect to home after a brief delay
        setTimeout(() => {
            window.location.href = 'index.html#menu';
        }, 2000);
    });
    
    // Close modal when clicking outside
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.add('hidden');
            }
        });
    });
}

// Handle order form submission
function handleOrderSubmit() {
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    
    if (!fullName || !email || !phone || !address) {
        showToaster('⚠️ Please fill all fields');
        return;
    }
    
    if (phone.length !== 10 || !/^\d+$/.test(phone)) {
        showToaster('⚠️ Phone number must be 10 digits');
        return;
    }
    
    // Close order form modal
    document.getElementById('orderFormModal').classList.add('hidden');
    
    // Show QR code modal
    showQRCodeModal(fullName, email, phone, address);
}

// Show QR code modal
function showQRCodeModal(name, email, phone, address) {
    const product = getProductData();
    const orderId = '#' + Math.floor(100000 + Math.random() * 900000);
    const totalAmount = Number(product.amount) + 49;
    
    // Generate QR code using API
    const qrDataString = `Order: ${orderId}\nItem: ${product.name}\nCustomer: ${name}\nPhone: ${phone}\nEmail: ${email}`;
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrDataString)}`;
    
    document.getElementById('qrCode').src = qrUrl;
    document.getElementById('orderId').textContent = orderId;
    document.getElementById('customerNameDisplay').textContent = name;
    document.getElementById('totalAmountDisplay').textContent = `₹${totalAmount}`;
    
    // Store order data in session
    sessionStorage.setItem('lastOrder', JSON.stringify({
        orderId,
        name: product.name,
        customerName: name,
        email,
        phone,
        address,
        amount: totalAmount,
    }));
    
    document.getElementById('qrModal').classList.remove('hidden');
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    displayProduct();
    initializeEventListeners();
});
