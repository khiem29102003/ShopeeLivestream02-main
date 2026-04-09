const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const startBtn = document.getElementById('startLive');
const loading = document.getElementById('loading');
const statusText = document.getElementById('statusText');

// Thông tin tài khoản Shopee giả lập
const shopeeUser = "user123";
const shopeePass = "password123";

// URL trang Shopee Live
const shopeeLiveURL = "https://shopee.vn/buyer/login?next=https%3A%2F%2Fshopee.vn%2F";

// Hàm kiểm tra đăng nhập
function checkLogin() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === "" || password === "") {
        alert("⚠️ Vui lòng nhập đầy đủ Username và Password!");
        return false;
    }

    if (username === shopeeUser && password === shopeePass) {
        return true; // Đăng nhập đúng
    } else {
        alert("❌ Sai tài khoản hoặc mật khẩu!");
        return false;
    }
}

// Hàm bắt đầu Livestream
function startLivestream() {
    if (checkLogin()) {
        // Hiển thị hiệu ứng tải
        loading.style.display = "block";
        statusText.innerText = "⏳ Đang kết nối đến Shopee Live...";
        statusText.style.color = "blue";

        // Chuyển hướng đến trang Shopee Live sau 3 giây
        setTimeout(() => {
            window.location.href = shopeeLiveURL;
        }, 3000);
    }
}

// Lắng nghe sự kiện nhấn nút "Bắt đầu Livestream"
startBtn.addEventListener('click', startLivestream);

// Nhấn Enter để đăng nhập
document.addEventListener('keydown', (event) => {
    if (event.key === "Enter") {
        startLivestream();
    }
});
