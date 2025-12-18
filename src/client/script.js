const API_URL = 'http://localhost:3333'; // Cổng NestJS của bạn
        let currentMode = 'signin'; // 'signin' hoặc 'signup'
        let token = localStorage.getItem('access_token');

        // Kiểm tra nếu có token thì hiện profile luôn
        if(token) {
            showProfileSection();
        }

        function switchTab(mode) {
            currentMode = mode;
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            event.target.classList.add('active');
            
            const btn = document.getElementById('btn-submit');
            if(mode === 'signin') btn.innerText = 'Đăng Nhập';
            else btn.innerText = 'Đăng Ký';
        }

        async function handleSubmit() {
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            const endpoint = currentMode === 'signin' ? '/auth/signin' : '/auth/signup';

            try {
                const response = await fetch(`${API_URL}${endpoint}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (!response.ok) {
                    alert('Lỗi: ' + (data.message || 'Có lỗi xảy ra'));
                    return;
                }

                // Nếu thành công, NestJS trả về access_token
                if (data.access_token) {
                    alert(currentMode === 'signin' ? 'Đăng nhập thành công!' : 'Đăng ký thành công!');
                    localStorage.setItem('access_token', data.access_token); // Lưu token vào trình duyệt
                    showProfileSection();
                }

            } catch (error) {
                console.error(error);
                alert('Không kết nối được tới Server. Bạn đã bật NestJS và enableCors chưa?');
            }
        }

        async function getMe() {
            const token = localStorage.getItem('access_token');
            try {
                const response = await fetch(`${API_URL}/users/me`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}` // Gửi token lên header
                    }
                });
                
                const user = await response.json();
                const displayArea = document.getElementById('response-area');
                displayArea.classList.remove('hidden');
                displayArea.innerText = JSON.stringify(user, null, 2); // Hiển thị JSON đẹp
                
            } catch (error) {
                alert('Lỗi khi lấy thông tin user');
            }
        }

        function showProfileSection() {
            document.getElementById('auth-section').classList.add('hidden');
            document.getElementById('profile-section').classList.remove('hidden');
        }

        function logout() {
            localStorage.removeItem('access_token');
            location.reload(); // Tải lại trang
        }