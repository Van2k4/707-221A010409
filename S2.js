document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const pass = document.getElementById("password").value;
    const agree = document.getElementById("agree").checked;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,}$/;

    if (!emailRegex.test(email)) return alert("Email không hợp lệ!");
    if (!passRegex.test(pass)) return alert("Mật khẩu yếu!");
    if (!agree) return alert("Bạn phải đồng ý điều khoản.");

    const user = { name, email, pass };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Đăng ký thành công!");
});
