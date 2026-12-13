const anhGioChuc = document.getElementById("gio-chuc");
const anhGioDonVi = document.getElementById("gio-don-vi");
const anhPhutChuc = document.getElementById("phut-chuc");
const anhPhutDonVi = document.getElementById("phut-don-vi");
const anhGiayChuc = document.getElementById("giay-chuc");
const anhGiayDonVi = document.getElementById("giay-don-vi");
const loiChao = document.getElementById("loi-chao");

function tenAnhSo(so) {
    if (so < 10) {
        return "0" + so;
    }
    return String(so);
}

function ganSo(anhChuc, anhDonVi, so) {
    anhChuc.src = "images/" + tenAnhSo(Math.floor(so / 10)) + ".gif";
    anhDonVi.src = "images/" + tenAnhSo(so % 10) + ".gif";
}

function chaoTheoBuoi() {
    const gio = new Date().getHours();
    if (gio < 11) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function capNhatDongHo() {
    const bayGio = new Date();
    ganSo(anhGioChuc, anhGioDonVi, bayGio.getHours());
    ganSo(anhPhutChuc, anhPhutDonVi, bayGio.getMinutes());
    ganSo(anhGiayChuc, anhGiayDonVi, bayGio.getSeconds());
    loiChao.textContent = chaoTheoBuoi();
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
