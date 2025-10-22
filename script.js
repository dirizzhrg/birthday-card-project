document.addEventListener('DOMContentLoaded', () => {
    // ตัวแปรสำหรับ Element ต่างๆ
    const candles = document.querySelectorAll('.candle');
    const envelopeArea = document.getElementById('envelopeArea');
    const envelope = document.getElementById('envelope');
    const letterPopup = document.getElementById('letterPopup');
    const closeLetterBtn = document.getElementById('closeLetterBtn');
    const birthdaySong = document.getElementById('birthdaySong');
    const galleryTrack = document.getElementById('galleryTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const blowInstruction = document.getElementById('blowInstruction'); // คำแนะนำ

    let blownOutCount = 0;
    let currentImageIndex = 0;
    const totalImages = galleryTrack.children.length; // นับรูปภาพอัตโนมัติ (ตอนนี้คือ 4)

    // --- 1. เล่นเพลงทันทีที่เข้าหน้าเว็บ (เมื่อผู้ใช้คลิก) ---
    function playMusic() {
        // ต้องมี user interaction ก่อน
        document.body.addEventListener('click', function startMusic() {
            birthdaySong.play().catch(e => console.log("Music play failed:", e));
            document.body.removeEventListener('click', startMusic); 
        }, { once: true });
        
        // เพิ่มคำแนะนำให้คลิกเพื่อเริ่มเพลง
        if (blowInstruction) {
             blowInstruction.textContent = 'เป่าเค้กกันน้องชายยยย🎂';
        }
    }
    playMusic();


    // --- 2. การเป่าเทียนและนับ (คลิกที่เทียนทีละเล่ม) ---
    candles.forEach(candle => {
        candle.addEventListener('click', () => {
            const flame = candle.querySelector('.flame');
            
            // ถ้าเทียนยังไม่ดับ
            if (!flame.classList.contains('off')) {
                flame.classList.add('off'); // ดับไฟ
                blownOutCount++;
                
                // อัปเดตคำแนะนำ
                blowInstruction.textContent = `เหลือเทียนที่ต้องดับอีก ${candles.length - blownOutCount} เล่ม!`;

                // ตรวจสอบว่าดับหมดหรือยัง
                if (blownOutCount === candles.length) {
                    handleAllCandlesBlownOut();
                }
            }
        });
    });

    // --- 3. จัดการเมื่อเทียนดับหมดแล้ว (ซองจดหมายลอยขึ้น) ---
    function handleAllCandlesBlownOut() {
        blowInstruction.textContent = 'มีความสุขมากๆนะน้องชาย! ✉️';
        
        // 1. นำคลาส 'hidden' ออก
        envelopeArea.classList.remove('hidden'); 

        // 2. สั่งให้ลอยขึ้นโดยเพิ่มคลาส show-and-float (เรียกใช้ transition ใน CSS)
        setTimeout(() => {
            envelopeArea.classList.add('show-and-float'); 
        }, 50);
    }

    // --- 4. การเปิดและปิดจดหมาย ---
    envelope.addEventListener('click', () => {
        letterPopup.classList.remove('hidden'); // แสดงกล่องจดหมาย
        // ไม่ต้องซ่อน envelopeArea.classList.add('hidden'); ในตอนนี้ เพราะ envelope-area อยู่ในตำแหน่งลอยแล้ว
    });

    closeLetterBtn.addEventListener('click', () => {
        letterPopup.classList.add('hidden'); // ซ่อนกล่องจดหมาย
    });

    // --- 5. การเลื่อนรูปภาพในแกลเลอรี่ ---
    function updateGallery() {
        const offset = currentImageIndex * -100; // เลื่อนรูปภาพเป็น %
        galleryTrack.style.transform = `translateX(${offset}%)`;
    }

    // ปุ่มเลื่อนไปข้างหน้า
    nextBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex + 1) % totalImages;
        updateGallery();
    });

    // ปุ่มเลื่อนไปข้างหลัง
    prevBtn.addEventListener('click', () => {
        currentImageIndex = (currentImageIndex - 1 + totalImages) % totalImages;
        updateGallery();
    });
});