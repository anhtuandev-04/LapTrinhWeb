// Initial setup for the slider
let currentIndex = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;
const dots = document.querySelectorAll('.dot');
 // Hiển thị slide hiện tại
 function showSlide(index) {
    if (index >= totalSlides) index = 0;
    if (index < 0) index = totalSlides - 1;
    currentIndex = index;

    // Di chuyển slider
    document.querySelector('.slider').style.transform = `translateX(-${currentIndex * 100}%)`;

    // Cập nhật dấu chấm
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}
 // Chuyển slide khi click dấu chấm
 function currentSlide(index) {
    showSlide(index);
}
// Khởi tạo slide đầu tiên
showSlide(currentIndex);
// Function to move to the next or previous slide
function moveSlide(direction) {
    currentIndex += direction;
    showSlide(currentIndex);
}

// Tự động chuyển slide sau mỗi 4 giây
setInterval(() => {
    showSlide(currentIndex + 1);
}, 4000);

// Click event to redirect to product details page
document.querySelectorAll('.product').forEach(product => {
    product.addEventListener('click', () => {
        const productId = product.getAttribute('data-product-id');
        window.location.href = `product.html?id=${productId}`;
    });
});

// Lấy thông tin từ URL
const params = new URLSearchParams(window.location.search);
const productId = params.get('id');

// Dữ liệu sản phẩm
const productsData = {
    iphone14: {
        name: 'iPhone 14',
        price: 20000000,
        description: 'iPhone 14 là điện thoại cao cấp với màn hình Super Retina XDR OLED.',
        image: 'iphone_14.jpg'
    },
    macbook: {
        name: 'MacBook Pro',
        price: 35000000,
        description: 'MacBook Pro có màn hình Retina và chip Apple M1, hiệu năng mạnh mẽ.',
        image: 'Macbook_Pro.jpg'
    },
    airpod: {
        name: 'AirPod',
        price: 5000000,
        description: 'AirPods là tai nghe không dây với âm thanh chất lượng cao.',
        image: 'Airpod.jpg'
    }
};

// Hiển thị thông tin sản phẩm
const product = productsData[productId];
if (product) {
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-price').textContent = 'Giá: ' + product.price.toLocaleString() + ' VNĐ';
    document.getElementById('product-description').textContent = 'Mô tả: ' + product.description;
    document.getElementById('product-image').src = product.image;
}

// Xử lý sự kiện nút Buy Now
document.getElementById('buy-now')?.addEventListener('click', () => {
    let checkoutSection = document.getElementById('checkout-section');
    checkoutSection.style.display = 'block'; // Hiển thị bảng thanh toán

    // Lấy số lượng từ input
    let quantity = parseInt(document.getElementById('quantity').value);

    // Thêm sản phẩm vào bảng thanh toán
    let checkoutTableBody = document.querySelector('#checkout-table tbody');
    checkoutTableBody.innerHTML = `
        <tr>
            <td>${product.name}</td>
            <td>${product.price.toLocaleString()} VNĐ</td>
            <td>${quantity}</td>
            <td>${(product.price * quantity).toLocaleString()} VNĐ</td>
        </tr>
    `;
});

// Xác nhận thanh toán
document.getElementById('confirm-payment')?.addEventListener('click', () => {
    alert('Thanh toán thành công!');
    // Ẩn bảng thanh toán sau khi thanh toán
    document.getElementById('checkout-section').style.display = 'none';
});

// Xử lý giỏ hàng (giữ nguyên)
let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.getElementById('add-to-cart')?.addEventListener('click', () => {
    let quantity = parseInt(document.getElementById('quantity').value); // Lấy số lượng từ input
    let productToAdd = {
        name: product.name,
        price: product.price,
        quantity: quantity
    };
    cart.push(productToAdd);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
});

// Tăng giảm số lượng
document.getElementById('increase-quantity')?.addEventListener('click', () => {
    let quantityInput = document.getElementById('quantity');
    quantityInput.value = parseInt(quantityInput.value) + 1; // Tăng số lượng lên 1
});

document.getElementById('decrease-quantity')?.addEventListener('click', () => {
    let quantityInput = document.getElementById('quantity');
    if (parseInt(quantityInput.value) > 1) { // Đảm bảo số lượng không nhỏ hơn 1
        quantityInput.value = parseInt(quantityInput.value) - 1; // Giảm số lượng đi 1
    }
});

// Hiển thị giỏ hàng từ localStorage
function displayCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let cartTableBody = document.querySelector('#cart-table tbody');
    cartTableBody.innerHTML = ''; // Xóa nội dung cũ

    if (cart.length === 0) {
        cartTableBody.innerHTML = '<tr><td colspan="5">Giỏ hàng của bạn đang trống!</td></tr>';
    } else {
        cart.forEach((item, index) => {
            let row = `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.price.toLocaleString()} VNĐ</td>
                    <td>${item.quantity}</td>
                    <td>${(item.price * item.quantity).toLocaleString()} VNĐ</td>
                    <td><button class="remove-item" data-index="${index}">Remove</button></td>
                </tr>
            `;
            cartTableBody.innerHTML += row;
        });

        attachRemoveItemEvent(); // Gắn sự kiện cho nút xóa
    }
}

// Xóa sản phẩm khỏi giỏ hàng
function attachRemoveItemEvent() {
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (event) => {
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            let itemIndex = event.target.getAttribute('data-index');

            // Xóa sản phẩm khỏi giỏ hàng
            cart.splice(itemIndex, 1);
            localStorage.setItem('cart', JSON.stringify(cart));

            // Cập nhật lại bảng giỏ hàng
            displayCart();
        });
    });
}

// Xử lý sự kiện Pay
document.getElementById('checkout').addEventListener('click', () => {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        alert('Giỏ hàng của bạn đang trống!');
        return;
    }

    // Xác nhận thanh toán
    let isConfirmed = confirm('Bạn có chắc chắn muốn thanh toán?');
    if (isConfirmed) {
        // Giả lập quá trình thanh toán thành công
        alert('Thanh toán thành công! Cảm ơn bạn đã mua hàng.');

        // Xóa giỏ hàng
        localStorage.removeItem('cart');

        // Chuyển hướng đến trang xác nhận thanh toán
        window.location.href = 'confirmation.html';
    }
});

// Hiển thị giỏ hàng khi trang được tải
window.onload = displayCart;

