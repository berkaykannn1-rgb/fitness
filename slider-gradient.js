// Slider doluluk oranına göre Webkit track gradientini günceller
function updateSliderGradient(slider) {
    const min = slider.min ? Number(slider.min) : 0;
    const max = slider.max ? Number(slider.max) : 100;
    const val = Number(slider.value);
    const percent = ((val - min) * 100) / (max - min);
    slider.style.setProperty('--percent', percent + '%');

    // Slider'a bağlı output değerini ve emoji konumunu güncelle
    if (slider.id === 'hedefKilo') {
        slider.parentElement.style.setProperty('--kilo-percent', percent);
        const kiloOutput = document.getElementById('kiloOutput');
        if (kiloOutput) {
            kiloOutput.textContent = val + 'kg';
        }
    }
    if (slider.id === 'antrenmanSure') {
        slider.parentElement.style.setProperty('--sure-percent', percent);
        const sureOutput = document.getElementById('sureOutput');
        if (sureOutput) {
            sureOutput.textContent = val + ' dakika';
        }
    }
}

// Tüm range inputlar için dinamik gradient ve emoji uygula
window.addEventListener('DOMContentLoaded', function() {
    const sliders = document.querySelectorAll('input[type="range"]');
    sliders.forEach(function(slider) {
        updateSliderGradient(slider);
        slider.addEventListener('input', function() {
            updateSliderGradient(slider);
        });
    });
});
