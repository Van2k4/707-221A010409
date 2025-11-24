const products = [
    "Laptop Asus",
    "Chuột Logitech",
    "Bàn phím Cơ",
    "Tai nghe Sony",
    "Màn hình Dell"
];

function renderProducts(list) {
    const container = document.getElementById("product-list");
    container.innerHTML = list.map(p => `<div class="product">${p}</div>`).join("");
}

renderProducts(products);

function searchProduct() {
    let keyword = document.getElementById("search").value.trim().toLowerCase();

    // tránh lỗi injection bằng cách loại ký tự đặc biệt
    keyword = keyword.replace(/[<>\/]/g, "");

    const result = products.filter(p => p.toLowerCase().includes(keyword));

    if (result.length === 0) {
        alert("Không tìm thấy sản phẩm!");
    } else {
        renderProducts(result);
    }
}
