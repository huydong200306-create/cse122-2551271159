const oPhepTinh = document.getElementById("phep-tinh");
const oKetQua = document.getElementById("ket-qua");

let bieuThuc = "";
let vuaTinh = false;

function apDung(toanTu, a, b) {
    if (toanTu === "+") return a + b;
    if (toanTu === "-") return a - b;
    if (toanTu === "*") return a * b;
    if (toanTu === "/") return a / b;
    if (toanTu === "%") return a % b;
    return 0;
}

function tinhBieuThuc(chuoi) {
    const sach = chuoi
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/\s+/g, "");
    if (!sach) return null;
    const tokens = sach.match(/\d+(\.\d+)?|[+\-*/%]/g);
    if (!tokens) return null;
    while (tokens.length && /^[+\-*/%]$/.test(tokens[tokens.length - 1])) {
        tokens.pop();
    }
    if (!tokens.length) return null;
    const doUuTien = { "*": 2, "/": 2, "%": 2, "+": 1, "-": 1 };
    const so = [];
    const toanTu = [];
    for (const t of tokens) {
        if (/^[\d.]+$/.test(t)) {
            so.push(parseFloat(t));
        } else {
            while (toanTu.length && doUuTien[toanTu[toanTu.length - 1]] >= doUuTien[t]) {
                const b = so.pop();
                const a = so.pop();
                so.push(apDung(toanTu.pop(), a, b));
            }
            toanTu.push(t);
        }
    }
    while (toanTu.length) {
        const b = so.pop();
        const a = so.pop();
        so.push(apDung(toanTu.pop(), a, b));
    }
    const ketQua = so[0];
    if (!isFinite(ketQua)) return "Lỗi";
    if (Number.isInteger(ketQua)) return String(ketQua);
    return String(Number(ketQua.toFixed(8)));
}

function capNhatHienThi() {
    oPhepTinh.textContent = bieuThuc;
    const ketQua = tinhBieuThuc(bieuThuc);
    oKetQua.textContent = ketQua === null ? "0" : ketQua;
}

function bamNut(giaTri) {
    if (giaTri === "C" || giaTri === "AC") {
        bieuThuc = "";
        vuaTinh = false;
        capNhatHienThi();
        return;
    }
    if (giaTri === "=") {
        const ketQua = tinhBieuThuc(bieuThuc);
        if (ketQua !== null && ketQua !== "Lỗi") {
            oPhepTinh.textContent = bieuThuc + " =";
            bieuThuc = ketQua;
            vuaTinh = true;
            oKetQua.textContent = ketQua;
        }
        return;
    }
    if (vuaTinh && /^[\d.]$/.test(giaTri)) {
        bieuThuc = "";
        vuaTinh = false;
    }
    bieuThuc += giaTri;
    vuaTinh = false;
    capNhatHienThi();
}

document.querySelectorAll(".ban-phim .nut").forEach(function (nut) {
    nut.addEventListener("click", function () {
        bamNut(nut.getAttribute("data-gia-tri"));
    });
});

document.addEventListener("keydown", function (e) {
    const phim = e.key;
    if (/^[0-9.]$/.test(phim)) {
        bamNut(phim);
    } else if (phim === "+" || phim === "-" || phim === "*" || phim === "/" || phim === "%") {
        bamNut(phim);
    } else if (phim === "Enter" || phim === "=") {
        e.preventDefault();
        bamNut("=");
    } else if (phim === "Backspace" || phim === "Delete" || phim === "Escape") {
        bamNut("C");
    }
});
