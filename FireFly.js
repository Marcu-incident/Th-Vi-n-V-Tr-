function upDate(previewPic) {

    console.log("Sự kiện upDate đã được kích hoạt thành công!");

    console.log("Văn bản alt: " + previewPic.alt);
    console.log("Đường dẫn ảnh src: " + previewPic.src);

    var mainImage = document.getElementById("image");

    mainImage.innerHTML = previewPic.alt;

    mainImage.style.backgroundImage = "url('" + previewPic.src + "')";
}


function unDo() {

    console.log("Sự kiện unDo đã được kích hoạt thành công!");

    var mainImage = document.getElementById("image");

    mainImage.style.backgroundImage = "url('')";

    mainImage.innerHTML =
        "Di chuột qua hình ảnh bên dưới để hiển thị tại đây.";
}


function initializeGallery() {

    console.log("Trang web đã tải xong hoàn toàn!");

    addTabFocusAttributes();
}


function addTabFocusAttributes() {

    var images = document.getElementsByClassName("preview");

    console.log(
        "Bắt đầu chạy vòng lặp để thêm thuộc tính tabindex..."
    );

    for (var i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

        console.log(
            "Đã thêm thuộc tính tabindex thành công cho ảnh thứ: "
            + (i + 1)
        );
    }
}


// Lắng nghe sự kiện khi trang web tải xong
window.addEventListener("load", initializeGallery);
