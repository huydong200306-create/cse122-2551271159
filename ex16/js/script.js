const congViec = [
    { ten: "Đọc chương HTML5 cơ bản", xong: true },
    { ten: "Làm bài tập CSS Grid", xong: false },
    { ten: "Quay video OBS nộp bài", xong: false }
];

const oDanhSach = document.getElementById("danh-sach");
const oChanTrang = document.getElementById("chan-trang");
const form = document.querySelector(".thanh-nhap");
const oNhap = document.getElementById("o-viec-moi");

function capNhatChanTrang() {
    const chuaXong = congViec.filter(function (viec) {
        return !viec.xong;
    }).length;
    oChanTrang.textContent = "Còn " + chuaXong + " việc chưa hoàn thành";
}

function veDanhSach() {
    oDanhSach.innerHTML = "";
    congViec.forEach(function (viec, viTri) {
        const li = document.createElement("li");
        if (viec.xong) {
            li.className = "done";
        }

        const oKiem = document.createElement("span");
        oKiem.className = "o-kiem";

        const ten = document.createElement("span");
        ten.className = "ten-viec";
        ten.textContent = viec.ten;

        const nutXoa = document.createElement("button");
        nutXoa.className = "nut-xoa";
        nutXoa.textContent = "Xoá";

        li.addEventListener("click", function () {
            viec.xong = !viec.xong;
            li.classList.toggle("done", viec.xong);
            capNhatChanTrang();
        });

        nutXoa.addEventListener("click", function (e) {
            e.stopPropagation();
            congViec.splice(viTri, 1);
            veDanhSach();
            capNhatChanTrang();
        });

        li.appendChild(oKiem);
        li.appendChild(ten);
        li.appendChild(nutXoa);
        oDanhSach.appendChild(li);
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    const ten = oNhap.value.trim();
    if (!ten) {
        return;
    }
    congViec.push({ ten: ten, xong: false });
    oNhap.value = "";
    veDanhSach();
    capNhatChanTrang();
});

veDanhSach();
capNhatChanTrang();
