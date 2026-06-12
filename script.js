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
function renderPosts() {
    const container = document.getElementById('feedContainer');
    
    container.innerHTML = posts.map(post => `
        <div class="card bg-transparent border-secondary mb-3 p-3" style="border-radius: 12px;">
            <div class="d-flex align-items-start">
                <div class="bg-secondary rounded-circle me-3 flex-shrink-0" style="width: 48px; height: 48px;"></div>
                
                <div class="w-100">
                    <div class="d-flex align-items-center mb-1">
                        <strong class="text-white me-2">Stella Audhina</strong>
                        <span class="text-secondary" style="font-size: 0.9em;">@stellaaudhina · ${post.timestamp}</span>
                    </div>
                    
                    <p class="text-white mb-2" style="font-size: 0.95em;">${post.content}</p>
                    
                    <div class="d-flex text-secondary mt-3" style="font-size: 0.85em;">
                        <div class="me-4 cursor-pointer">💬 0 Replies</div>
                        <div class="cursor-pointer">❤️ 0 Likes</div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}