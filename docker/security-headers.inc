# Header bảo mật dùng chung, giống public/_headers. Được include trong từng location của nginx.conf
# (nginx bỏ add_header của cấp server nếu location có add_header riêng, nên phải include lại).
# Khác public/_headers: connect-src cho phép http://localhost:8000 (VITE_API_URL mặc định), để API giả chạy
# được khi chạy thử PROD trên máy. Khi có backend thật: thay bằng domain API thật.
add_header X-Content-Type-Options "nosniff" always;
add_header X-Frame-Options "DENY" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' http://localhost:8000; worker-src 'self' blob:; frame-ancestors 'none'; base-uri 'self'; form-action 'self'" always;
