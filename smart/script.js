let inventory = [
    { id: "P001", name: "Laptop", category: "Electronics", qty: 10, price: 800 },
    { id: "P002", name: "Desk Chair", category: "Furniture", qty: 25, price: 150 },
    { id: "P003", name: "Wireless Mouse", category: "Accessories", qty: 50, price: 25 },
    { id: "1199904783", name: "cpu", category: "accessories", qty: 45, price: 10000000 }
];

let currentEditingId = null;

function showView(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    if (viewId === 'dashboard') {
        renderTable(inventory);
        document.getElementById('idError').style.display = 'none';
    }
}

function renderTable(data) {
    const tbody = document.getElementById('productBody');
    tbody.innerHTML = '';
    
    data.forEach(item => {
        const total = item.qty * item.price;

        tbody.innerHTML += `
            <tr>
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.category}</td>
                <td>${item.qty}</td>
                <td>$${item.price.toLocaleString()}</td>
                <td class="total-cell">$${total.toLocaleString()}</td>
                <td>
                    <button class="btn btn-edit" onclick="prepareUpdate('${item.id}')">Edit</button>
                    <button class="btn btn-delete" onclick="confirmDelete('${item.id}')">Delete</button>
                </td>
            </tr>`;
    });
}

function addProduct() {
    const id = document.getElementById('addId').value.trim();
    const name = document.getElementById('addName').value.trim();
    const cat = document.getElementById('addCategory').value.trim();
    const qty = parseInt(document.getElementById('addQty').value);
    const price = parseFloat(document.getElementById('addPrice').value);

    if (!id || !name || !cat || isNaN(qty) || isNaN(price) || qty < 0 || price < 0) {
        alert("All fields are required and numbers must be positive.");
        return;
    }

    if (inventory.some(p => p.id === id)) {
        document.getElementById('idError').style.display = 'block';
        return;
    }

    inventory.push({ id, name, category: cat, qty, price });
    clearAddForm();
    showView('dashboard');
}

function prepareUpdate(id) {
    const product = inventory.find(p => p.id === id);
    if (product) {
        currentEditingId = id;
        document.getElementById('editingName').innerText = product.name;
        document.getElementById('updateQty').value = product.qty;
        document.getElementById('updatePrice').value = product.price;
        showView('updatePage');
    }
}

function saveUpdate() {
    const q = parseInt(document.getElementById('updateQty').value);
    const p = parseFloat(document.getElementById('updatePrice').value);

    if (isNaN(q) || isNaN(p) || q < 0 || p < 0) {
        alert("Please enter valid positive numbers.");
        return;
    }

    const index = inventory.findIndex(prod => prod.id === currentEditingId);
    inventory[index].qty = q;
    inventory[index].price = p;
    showView('dashboard');
}

function confirmDelete(id) {
    if (confirm(`Are you sure you want to remove Product ID: ${id}?`)) {
        inventory = inventory.filter(p => p.id !== id);
        renderTable(inventory);
        alert("Product removed successfully.");
    }
}

function searchProducts() {
    const term = document.getElementById('mainSearchInput').value.toLowerCase();
    const filtered = inventory.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.category.toLowerCase().includes(term) ||
        p.id.toLowerCase().includes(term)
    );
    renderTable(filtered);
}

function clearAddForm() {
    document.getElementById('addId').value = '';
    document.getElementById('addName').value = '';
    document.getElementById('addCategory').value = '';
    document.getElementById('addQty').value = '';
    document.getElementById('addPrice').value = '';
}

window.onload = () => renderTable(inventory);