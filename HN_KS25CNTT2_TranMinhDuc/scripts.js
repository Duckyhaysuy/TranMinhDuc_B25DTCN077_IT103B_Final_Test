let products = JSON.parse(localStorage.getItem('products')) || [];
let editingId = null;

const nameInput = document.getElementById("iName");
const priceInput = document.getElementById("iPrice");
const stockInput = document.getElementById("iStock");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const pageSz = document.getElementById("pageSz");
const tbody = document.getElementById("tbody");
const totalBadge = document.getElementById("totalBadge");
const emptyState = document.getElementById("emptyState");

function saveToLocalStorage() {
  localStorage.setItem("products", JSON.stringify(products));
}

function resetForm() {
  nameInput.value = "";
  priceInput.value = "";
  stockInput.value = "";
  editingId = null;
  document.getElementById("formTitle").textContent = "Thêm sản phẩm mới";
  document.getElementById("btnSubmit").textContent = "Thêm sản phẩm";
}

function submitForm() {
  const name = nameInput.value.trim();
  const price = parseFloat(priceInput.value.trim());
  const stock = parseInt(stockInput.value.trim());

  if (!name) {
    alert("Vui lòng nhập tên sản phẩm.");
    return;
  }
  if (products.some(p => p.name.toLowerCase() === name.toLowerCase() && p.id !== editingId)) {
    alert("Tên sản phẩm đã tồn tại.");
    return;
  }
  if (!price || price <= 0) {
    alert("Giá phải là số dương lớn hơn 0.");
    return;
  }
  if (isNaN(stock) || stock < 0) {
    alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
    return;
  }

  if (editingId !== null) {
    const product = products.find(p => p.id === editingId);
    product.name = name;
    product.price = price;
    product.stock = stock;
    alert("Cập nhật sản phẩm thành công!");
  } else {
    const newId = products.length > 0 ? products[products.length - 1 ].id + 1 : 1;
    const newProduct = { id: newId, name, price, stock };
    products.push(newProduct);
    alert("Thêm sản phẩm thành công!");
  }

  saveToLocalStorage();
  resetForm();
  renderProducts();
}

function renderProducts(list = products) {
  tbody.innerHTML = "";
  if (list.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
    list.forEach((product, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${index + 1}</td>
        <td class="td-name">${product.name}</td>
        <td class="td-price">${product.price.toLocaleString()} ₫</td>
        <td class="center" style="font-weight:700">${product.stock}</td>
        <td>
          <div class="td-actions">
            <button class="btn btn-sm btn-edit" onclick="editProduct(${product.id})">✏ Sửa</button>
            <button class="btn btn-sm btn-del" onclick="deleteProduct(${product.id})">✕ Xóa</button>
          </div>
        </td>
      `;
      tbody.appendChild(row);
    });
  }
  totalBadge.textContent = `${products.length} sản phẩm`;
}

function editProduct(id) {
  const product = products.find(p => p.id === id);
  nameInput.value = product.name;
  priceInput.value = product.price;
  stockInput.value = product.stock;
  editingId = id;
  document.getElementById("formTitle").textContent = "Chỉnh sửa sản phẩm";
  document.getElementById("btnSubmit").textContent = "Lưu thay đổi";
}

function deleteProduct(id) {
  if (confirm("Bạn có chắc muốn xóa sản phẩm không?")) {
    products = products.filter(p => p.id !== id);
    saveToLocalStorage();
    renderProducts();
    alert("Xóa sản phẩm thành công!");
  }
}

function searchProducts() {
  const keyword = searchInput.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(keyword));
  if (filtered.length === 0) {
    tbody.innerHTML = "";
    emptyState.style.display = "block";
    emptyState.querySelector("p").textContent = "Không tìm thấy sản phẩm phù hợp.";
  } else {
    renderProducts(filtered);
  }
}

searchInput.addEventListener("input", searchProducts);
sortSelect.addEventListener("change", sortProducts);
renderProducts();