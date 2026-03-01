const track = document.getElementById("sliderTrack");

let position = 0;
const speed = 0.35; // ปรับความเร็วได้

function animateSlider(){

    position -= speed;

    // รีเซ็ตเมื่อเลื่อนครบครึ่ง (loop เนียน)
    if(Math.abs(position) >= track.scrollWidth / 2){
        position = 0;
    }

    track.style.transform = `translateX(${position}px)`;

    requestAnimationFrame(animateSlider);
}

animateSlider();