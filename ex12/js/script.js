const hienNam = document.getElementById("hien-nam");
const hienThang = document.getElementById("hien-thang");
const hienNgay = document.getElementById("hien-ngay");
const hienThu = document.getElementById("hien-thu");
const loiChao = document.getElementById("loi-chao");
const form = document.getElementById("form-lich");
const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");

function chaoTheoBuoi() {
    const gio = new Date().getHours();
    if (gio < 11) return "Chào buổi sáng!";
    if (gio < 18) return "Chào buổi chiều!";
    return "Chào buổi tối!";
}

function inLich(ngay, thang, nam) {
    const ngaySo = Number(ngay);
    const thangSo = Number(thang);
    const namSo = Number(nam);
    const date = new Date(namSo, thangSo - 1, ngaySo);

    if (
        isNaN(date.getTime()) ||
        date.getDate() !== ngaySo ||
        date.getMonth() !== thangSo - 1 ||
        date.getFullYear() !== namSo
    ) {
        loiChao.textContent = "Ngày không hợp lệ!";
        return;
    }

    hienNam.textContent = namSo;
    hienThang.textContent = "Tháng " + thangSo;
    hienNgay.textContent = ngaySo;
    hienThu.textContent = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);
    loiChao.textContent = chaoTheoBuoi();
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    inLich(oNgay.value, oThang.value, oNam.value);
});

inLich(24, 12, 2026);