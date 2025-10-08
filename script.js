/**
 * وظيفة لتشغيل نطق النص باستخدام Speech Synthesis API.
 * يتم استدعاؤها عند النقر على أي جملة في index.html
 * @param {string} text النص المراد نطقه
 */
function speak(text) {
    // التحقق من دعم المتصفح لـ Speech Synthesis
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        
        // تعيين اللغة الفرنسية
        utterance.lang = 'fr-FR'; 
        utterance.rate = 0.9; // يمكنك تعديل سرعة النطق
        
        // إيقاف أي نطق سابق
        window.speechSynthesis.cancel();
        
        // بدء النطق
        window.speechSynthesis.speak(utterance);
    } else {
        // رسالة تنبيه في حالة عدم دعم الخاصية
        alert('عذراً، متصفحك لا يدعم خاصية نطق النص. يرجى استخدام متصفح حديث مثل Chrome أو Firefox.');
    }
}