//click dieu huong den trang chi tiet gio hang
document.querySelectorAll('.product').forEach(product => {
    product.addEventListener('click', () => {
        //lay gia tri product-id tu thang data-product-id :))
        const productId = product.getAttribute('data-product-id');
        //huong den trang chi tiet san pham
        window.location.href = `product.html?id=${productId}`;
    });
});

//xu li gio hang
let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.getElementById('add-to-cart')?.addEventListener('click', () => {
    let product = {
        name: "iPhone 14",
        price: 20000000,
        quantity: 1
    };
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
});

//hien thi gio hang
function renderCart() {
    let cartTable = document.querySelector('#cart-table tbody');
    cartTable.innerHTML = ''; //xoa trc khi hien thi
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.forEach((item, index) => {
        let row = `
            <tr>
                <td>${item.name}</td>
                <td>${item.price.toLocaleString()} VNĐ</td>
                <td>${item.quantity}</td>
                <td>${(item.price * item.quantity).toLocaleString()} VNĐ</td>
            </tr>
        `;
        cartTable.innerHTML += row;
    });
}

//thanh toan
document.getElementById('checkout')?.addEventListener('click', () => {
    alert('Thanh toán thành công!');
    localStorage.removeItem('cart');
    renderCart(); //update gio hang sau thanh toan
});

//goi ham hien thi gio hang
renderCart();

//xu li thanh tim kiem
document.getElementById('search-box')?.addEventListener('input', function() {
    let keyword = this.value.toLowerCase();
    let products = document.querySelectorAll('.product');

    products.forEach(product => {
        let productName = product.querySelector('h3').textContent.toLowerCase();
        if (productName.includes(keyword)) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
});
