// ================== Firebase Imports ==================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import {
    getAuth,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.5.2/firebase-auth.js";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.5.2/firebase-firestore.js";
import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11/+esm";

// ================== Firebase Config ==================
const firebaseConfig = {
    apiKey: "AIzaSyCqDrOIxQqWMOqjL5CK3iM6SOjTO_eeo7w",
    authDomain: "database-2abeb.firebaseapp.com",
    projectId: "database-2abeb",
    storageBucket: "database-2abeb.firebasestorage.app",
    messagingSenderId: "506664056838",
    appId: "1:506664056838:web:9f6cf1a539f11e506e6b87",
    measurementId: "G-33VBF91SDS"
};

// ================== Initialize ==================
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ================== DOM Elements ==================
const saveProductBtn = document.getElementById("saveProductBtn");
const logoutBtn = document.getElementById("logoutBtn");
const addToCartNavBtn = document.getElementById("addToCartBtn");
let editingProductId = null;

// ================== Auth State ==================
onAuthStateChanged(auth, (user) => {
    if (!user) return (location.href = "index.html");

    logoutBtn.onclick = () =>
        signOut(auth).then(() => location.href = "index.html");

    addToCartNavBtn.addEventListener("click", () => {
        window.location.href = "addtocard.html";
    });

    fetchProducts();
});

// ================== Save Product ==================
saveProductBtn.onclick = async () => {
    const image = document.getElementById("productImage").value.trim();
    const name = document.getElementById("productName").value.trim();
    const desc = document.getElementById("productDesc").value.trim();
    const price = document.getElementById("productPrice").value.trim();

    if (!image || !name || !desc || !price) {
        Swal.fire({ icon: "warning", title: "All fields are required" });
        return;
    }

    if (editingProductId) {
        await setDoc(doc(db, "products", editingProductId), { image, name, desc, price });
        editingProductId = null;
        Swal.fire({ icon: "success", title: "Product Updated", timer: 1500, showConfirmButton: false });
    } else {
        await addDoc(collection(db, "products"), { image, name, desc, price });
        Swal.fire({ icon: "success", title: "Product Added", timer: 1500, showConfirmButton: false });
    }

    // Clear fields
    document.getElementById("productImage").value = "";
    document.getElementById("productName").value = "";
    document.getElementById("productDesc").value = "";
    document.getElementById("productPrice").value = "";

    // Close modal
    bootstrap.Modal.getInstance(document.getElementById("addProductModal")).hide();

    fetchProducts();
};

// ================== Fetch Products ==================
const fetchProducts = async () => {
    const productList = document.getElementById("productList");
    productList.innerHTML = "";
    const snapshot = await getDocs(collection(db, "products"));

    snapshot.forEach(docSnap => {
        const data = docSnap.data();
        productList.innerHTML += `
            <div class="col-md-4 mb-3">
                <div class="card">
                    <img src="${data.image}" class="card-img-top" style="height:200px;object-fit:cover;">
                    <div class="card-body">
                        <h5>${data.name}</h5>
                        <p>${data.desc}</p>
                        <p><strong>Price:</strong> Rs. ${data.price}</p>
                        <button class="btn btn-warning btn-sm me-2" onclick="editProduct('${docSnap.id}')">Edit</button>  
                        <button class="btn btn-danger btn-sm me-2" onclick="deleteProduct('${docSnap.id}')">Delete</button>
                        <button class="btn btn-primary btn-sm" onclick='addToCart(${JSON.stringify(data)})'>Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    });
};

// ================== Add to Cart ==================
window.addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    Swal.fire({ icon: "success", title: `${product.name} added to cart!`, timer: 1200, showConfirmButton: false });
};

// ================== Delete Product ==================
window.deleteProduct = async (id) => {
    await deleteDoc(doc(db, "products", id));
    Swal.fire({ icon: "success", title: "Product Deleted", timer: 1200, showConfirmButton: false });
    fetchProducts();
};

// ================== Edit Product ==================
window.editProduct = async (id) => {
    const productSnap = await getDoc(doc(db, "products", id));
    const data = productSnap.data();

    document.getElementById("productImage").value = data.image;
    document.getElementById("productName").value = data.name;
    document.getElementById("productDesc").value = data.desc;
    document.getElementById("productPrice").value = data.price;

    editingProductId = id;
    new bootstrap.Modal(document.getElementById("addProductModal")).show();
};
