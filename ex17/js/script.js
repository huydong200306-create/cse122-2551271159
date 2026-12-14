const form = document.getElementById("form-dang-ky");
const oTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");

function ganTrangThai(oNhap, hopLe, loiNhan) {
    const thongBao = document.getElementById("tb-" + oNhap.id);
    oNhap.classList.remove("loi", "ok");
    thongBao.classList.remove("loi", "ok");
    if (hopLe) {
        oNhap.classList.add("ok");
        thongBao.classList.add("ok");
        thongBao.textContent = "✓ Hợp lệ";
    } else {
        oNhap.classList.add("loi");
        thongBao.classList.add("loi");
        thongBao.textContent = loiNhan;
    }
}

function kiemTraTen() {
    const hopLe = oTen.value.trim().length >= 2;
    ganTrangThai(oTen, hopLe, "✗ Họ và tên phải có ít nhất 2 ký tự");
    return hopLe;
}

function kiemTraEmail() {
    const hopLe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(oEmail.value.trim());
    ganTrangThai(oEmail, hopLe, "✗ Email không hợp lệ (thiếu tên miền)");
    return hopLe;
}

function kiemTraMatKhau() {
    const hopLe = oMatKhau.value.length >= 6;
    ganTrangThai(oMatKhau, hopLe, "✗ Mật khẩu phải có ít nhất 6 ký tự");
    return hopLe;
}

function kiemTraXacNhan() {
    const hopLe = oXacNhan.value.length > 0 && oXacNhan.value === oMatKhau.value;
    ganTrangThai(oXacNhan, hopLe, "✗ Mật khẩu xác nhận không khớp");
    return hopLe;
}

oTen.addEventListener("input", kiemTraTen);
oEmail.addEventListener("input", kiemTraEmail);
oMatKhau.addEventListener("input", function () {
    kiemTraMatKhau();
    kiemTraXacNhan();
});
oXacNhan.addEventListener("input", kiemTraXacNhan);

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const tatCaHopLe = kiemTraTen() && kiemTraEmail() && kiemTraMatKhau() && kiemTraXacNhan();
    if (tatCaHopLe) {
        alert("Đăng ký thành công!");
    }
});
