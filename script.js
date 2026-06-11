// Mengambil data dari localStorage saat halaman dimuat
let posts = JSON.parse(localStorage.getItem('posts')) || [];

function createPost() {
    const input = document.getElementById('postInput').value;
    
    // Validasi Input
    if (input.trim() === "") {
        alert("Postingan tidak boleh kosong!");
        return;
    }

    const newPost = {
        content: input,
        timestamp: new Date().toLocaleString()
    };

    // Tambahkan ke array dan simpan ke Local Storage
    posts.unshift(newPost); // Post terbaru di atas
    localStorage.setItem('posts', JSON.stringify(posts));
    
    renderPosts();
    document.getElementById('postInput').value = ""; // Bersihkan input
}

function renderPosts() {
    const container = document.getElementById('feedContainer');
    container.innerHTML = posts.map(post => `
        <div class="card mb-3 bg-secondary text-white">
            <div class="card-body">
                <p>${post.content}</p>
                <small>${post.timestamp}</small>
            </div>
        </div>
    `).join('');
}

// Render saat pertama kali load
renderPosts();