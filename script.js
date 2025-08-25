// ===== عزّام - المساعد الذكي للتجمع الصحي =====
// JavaScript للوظائف التفاعلية والتصنيف الذكي

// ===== المتغيرات العامة =====
let messageCounter = 0;
let isProcessing = false;

// ===== الكلمات المفتاحية للتصنيف =====
const medicalKeywords = [
    // أعراض طبية
    'ألم', 'وجع', 'صداع', 'حمى', 'سعال', 'زكام', 'إنفلونزا', 'التهاب', 'عدوى', 'فيروس',
    'بكتيريا', 'مرض', 'داء', 'متلازمة', 'اضطراب', 'خلل', 'نزيف', 'كسر', 'جرح', 'حرق',
    'طفح', 'حكة', 'تورم', 'انتفاخ', 'ضيق تنفس', 'خفقان', 'دوخة', 'غثيان', 'قيء', 'إسهال',
    'إمساك', 'حرقة', 'معدة', 'قولون', 'كبد', 'كلى', 'قلب', 'رئة', 'دماغ', 'عين', 'أذن',
    
    // تخصصات طبية
    'طبيب', 'دكتور', 'استشاري', 'أخصائي', 'جراح', 'باطنية', 'أطفال', 'نساء', 'ولادة',
    'عظام', 'جلدية', 'عيون', 'أنف', 'حنجرة', 'قلب', 'أعصاب', 'نفسية', 'تجميل', 'أسنان',
    'صيدلة', 'تحاليل', 'أشعة', 'مختبر', 'عملية', 'جراحة', 'منظار', 'خزعة', 'زراعة',
    
    // أدوية وعلاجات
    'دواء', 'علاج', 'مضاد', 'حيوي', 'مسكن', 'خافض', 'حرارة', 'مرهم', 'كريم', 'قطرة',
    'حقنة', 'إبرة', 'لقاح', 'تطعيم', 'فيتامين', 'مكمل', 'غذائي', 'حمية', 'ريجيم', 'تغذية',
    
    // فحوصات طبية
    'فحص', 'تحليل', 'صورة', 'أشعة', 'رنين', 'مغناطيسي', 'مقطعية', 'إيكو', 'تخطيط',
    'قلب', 'دم', 'بول', 'براز', 'سكر', 'ضغط', 'كوليسترول', 'هرمون', 'إنزيم', 'بروتين',
    
    // حالات طوارئ
    'طوارئ', 'إسعاف', 'حادث', 'إصابة', 'نوبة', 'أزمة', 'سكتة', 'جلطة', 'احتشاء', 'نزيف',
    'كسر', 'خلع', 'حرق', 'تسمم', 'اختناق', 'غيبوبة', 'إغماء', 'تشنج', 'صرع'
];

const administrativeKeywords = [
    // مواعيد وحجوزات
    'موعد', 'حجز', 'إلغاء', 'تأجيل', 'تأكيد', 'جدولة', 'وقت', 'تاريخ', 'يوم', 'ساعة',
    'صباح', 'مساء', 'ظهر', 'عصر', 'مغرب', 'فجر', 'ليل', 'أسبوع', 'شهر', 'سنة',
    
    // خدمات إدارية
    'تأمين', 'فاتورة', 'دفع', 'سداد', 'تكلفة', 'سعر', 'رسوم', 'خصم', 'عرض', 'باقة',
    'اشتراك', 'عضوية', 'تجديد', 'انتهاء', 'صلاحية', 'بطاقة', 'هوية', 'جواز', 'رخصة',
    
    // معلومات المستشفى
    'مستشفى', 'عيادة', 'مركز', 'قسم', 'جناح', 'طابق', 'غرفة', 'مكتب', 'استقبال',
    'معلومات', 'استعلامات', 'شكوى', 'اقتراح', 'تقييم', 'رأي', 'خدمة', 'جودة',
    
    // إجراءات إدارية
    'ملف', 'سجل', 'تقرير', 'شهادة', 'إفادة', 'وثيقة', 'نموذج', 'طلب', 'استمارة',
    'تصريح', 'موافقة', 'إذن', 'ترخيص', 'تسجيل', 'قيد', 'نقل', 'تحويل', 'إحالة',
    
    // موارد بشرية
    'موظف', 'طاقم', 'فريق', 'إدارة', 'مدير', 'رئيس', 'مسؤول', 'منسق', 'مشرف',
    'ممرض', 'فني', 'إداري', 'محاسب', 'سكرتير', 'حارس', 'عامل', 'نظافة', 'صيانة',
    
    // اتصال وتواصل
    'هاتف', 'رقم', 'اتصال', 'تواصل', 'إيميل', 'بريد', 'إلكتروني', 'رسالة', 'واتساب',
    'تلجرام', 'فيسبوك', 'تويتر', 'انستجرام', 'موقع', 'تطبيق', 'برنامج', 'نظام'
];

// ===== عناصر DOM =====
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const chatMessages = document.getElementById('chatMessages');
const charCount = document.getElementById('charCount');
const alertContainer = document.getElementById('alertContainer');
const alertMessage = document.getElementById('alertMessage');
const loadingOverlay = document.getElementById('loadingOverlay');
const welcomeSection = document.getElementById('welcomeSection');

// ===== تهيئة التطبيق =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // ربط الأحداث
    chatForm.addEventListener('submit', handleFormSubmit);
    messageInput.addEventListener('input', handleInputChange);
    messageInput.addEventListener('keydown', handleKeyDown);
    
    // تحديث عداد الأحرف
    updateCharCounter();
    
    // تركيز على مربع الإدخال
    messageInput.focus();
    
    console.log('تم تهيئة عزّام بنجاح! 🤖');
}

// ===== معالجة الأحداث =====
function handleFormSubmit(event) {
    event.preventDefault();
    
    if (isProcessing) {
        return;
    }
    
    const message = messageInput.value.trim();
    
    if (message === '') {
        showAlert('يرجى كتابة رسالة قبل الإرسال', 'warning');
        return;
    }
    
    if (message.length > 1000) {
        showAlert('الرسالة طويلة جداً. الحد الأقصى 1000 حرف', 'error');
        return;
    }
    
    sendMessage(message);
}

function handleInputChange() {
    updateCharCounter();
    autoResizeTextarea();
}

function handleKeyDown(event) {
    // إرسال بـ Enter (بدون Shift)
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        handleFormSubmit(event);
    }
}

// ===== وظائف الرسائل =====
function sendMessage(message) {
    if (isProcessing) return;
    
    isProcessing = true;
    
    // إخفاء قسم الترحيب بعد أول رسالة
    if (messageCounter === 0) {
        hideWelcomeSection();
    }
    
    // عرض رسالة المستخدم
    displayUserMessage(message);
    
    // مسح مربع الإدخال
    messageInput.value = '';
    updateCharCounter();
    autoResizeTextarea();
    
    // تصنيف الرسالة
    const messageType = classifyMessage(message);
    
    // عرض مؤشر التحميل
    showLoadingIndicator();
    
    // محاكاة معالجة الرسالة
    setTimeout(() => {
        processMessage(message, messageType);
    }, 1500 + Math.random() * 1000); // تأخير عشوائي لمحاكاة المعالجة الحقيقية
}

function displayUserMessage(message) {
    messageCounter++;
    
    const messageElement = createMessageElement({
        sender: 'أنت',
        text: message,
        type: 'user',
        avatar: '👤',
        time: getCurrentTime()
    });
    
    chatMessages.appendChild(messageElement);
    scrollToBottom();
}

function displayAssistantMessage(message, messageType) {
    const messageElement = createMessageElement({
        sender: 'عزّام',
        text: message,
        type: 'assistant',
        messageType: messageType,
        avatar: '🤖',
        time: getCurrentTime()
    });
    
    chatMessages.appendChild(messageElement);
    scrollToBottom();
}

function createMessageElement(data) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${data.type}-message`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.innerHTML = `<span class="avatar-icon">${data.avatar}</span>`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const headerDiv = document.createElement('div');
    headerDiv.className = 'message-header';
    
    const senderSpan = document.createElement('span');
    senderSpan.className = 'message-sender';
    senderSpan.textContent = data.sender;
    
    headerDiv.appendChild(senderSpan);
    
    // إضافة نوع الرسالة للمساعد فقط
    if (data.type === 'assistant' && data.messageType) {
        const typeSpan = document.createElement('span');
        typeSpan.className = `message-type ${data.messageType}`;
        typeSpan.textContent = data.messageType === 'medical' ? '🩺' : '🗂️';
        headerDiv.appendChild(typeSpan);
    }
    
    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    textDiv.textContent = data.text;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = data.time;
    
    contentDiv.appendChild(headerDiv);
    contentDiv.appendChild(textDiv);
    contentDiv.appendChild(timeDiv);
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    
    return messageDiv;
}

// ===== تصنيف الرسائل =====
function classifyMessage(message) {
    const normalizedMessage = message.toLowerCase().trim();
    
    let medicalScore = 0;
    let administrativeScore = 0;
    
    // حساب النقاط للكلمات الطبية
    medicalKeywords.forEach(keyword => {
        if (normalizedMessage.includes(keyword)) {
            medicalScore++;
        }
    });
    
    // حساب النقاط للكلمات الإدارية
    administrativeKeywords.forEach(keyword => {
        if (normalizedMessage.includes(keyword)) {
            administrativeScore++;
        }
    });
    
    // تحديد النوع بناءً على النقاط
    if (medicalScore > administrativeScore) {
        return 'medical';
    } else if (administrativeScore > medicalScore) {
        return 'general';
    } else {
        // في حالة التعادل، نحلل السياق أكثر
        return analyzeContext(normalizedMessage);
    }
}

function analyzeContext(message) {
    // كلمات مفتاحية إضافية للسياق
    const medicalContext = ['أشعر', 'يؤلمني', 'مريض', 'تعبان', 'متعب', 'مشكلة صحية', 'استشارة طبية'];
    const adminContext = ['أريد', 'كيف', 'متى', 'أين', 'معلومات', 'استفسار', 'سؤال'];
    
    for (let context of medicalContext) {
        if (message.includes(context)) {
            return 'medical';
        }
    }
    
    for (let context of adminContext) {
        if (message.includes(context)) {
            return 'general';
        }
    }
    
    // افتراضي: إداري
    return 'general';
}

// ===== معالجة الرسائل =====
function processMessage(message, messageType) {
    hideLoadingIndicator();
    
    if (messageType === 'medical') {
        // ===== مكان ربط OpenEvidence API =====
        // TODO: ربط مع OpenEvidence API للردود الطبية
        // const response = await callOpenEvidenceAPI(message);
        
        // رد مؤقت للاستفسارات الطبية
        const medicalResponse = generateMedicalResponse(message);
        displayAssistantMessage(medicalResponse, 'medical');
        
    } else {
        // ===== مكان ربط ChatGPT API =====
        // TODO: ربط مع ChatGPT API للردود الإدارية
        // const response = await callChatGPTAPI(message);
        
        // رد مؤقت للاستفسارات الإدارية
        const adminResponse = generateAdministrativeResponse(message);
        displayAssistantMessage(adminResponse, 'general');
    }
    
    isProcessing = false;
}

// ===== ردود مؤقتة (للاختبار) =====
function generateMedicalResponse(message) {
    const medicalResponses = [
        'شكراً لاستفسارك الطبي. بناءً على ما ذكرت، أنصحك بمراجعة الطبيب المختص للحصول على تشخيص دقيق. هذه المعلومات للإرشاد فقط ولا تغني عن الاستشارة الطبية.',
        'أفهم قلقك بشأن هذه الأعراض. من المهم عدم تجاهل أي أعراض صحية. أنصحك بحجز موعد مع طبيب مختص لإجراء الفحوصات اللازمة.',
        'بناءً على الأدلة الطبية المتاحة، هناك عدة احتمالات لما تصفه. لكن التشخيص الدقيق يتطلب فحصاً طبياً مباشراً. يرجى مراجعة الطبيب في أقرب وقت.',
        'هذا استفسار طبي مهم. أنصحك بعدم التأخير في مراجعة الطبيب، خاصة إذا كانت الأعراض مستمرة أو تزداد سوءاً. صحتك أهم من أي شيء آخر.'
    ];
    
    return medicalResponses[Math.floor(Math.random() * medicalResponses.length)];
}

function generateAdministrativeResponse(message) {
    const adminResponses = [
        'شكراً لتواصلك معنا. سأساعدك في استفسارك الإداري. يمكنك التواصل مع قسم خدمة العملاء على الرقم 920000000 أو زيارة مكتب الاستقبال.',
        'أهلاً بك في التجمع الصحي. بخصوص استفسارك، يمكنني توجيهك للقسم المناسب. هل تحتاج مساعدة في حجز موعد أم لديك استفسار آخر؟',
        'مرحباً بك. سأكون سعيداً لمساعدتك في هذا الأمر الإداري. للحصول على معلومات أكثر تفصيلاً، يرجى زيارة موقعنا الإلكتروني أو الاتصال بخدمة العملاء.',
        'شكراً لثقتك بخدماتنا. بخصوص استفسارك، يمكنني تزويدك بالمعلومات الأساسية الآن، وللتفاصيل الكاملة يرجى التواصل مع الإدارة المختصة.'
    ];
    
    return adminResponses[Math.floor(Math.random() * adminResponses.length)];
}

// ===== وظائف مساعدة =====
function updateCharCounter() {
    const currentLength = messageInput.value.length;
    charCount.textContent = currentLength;
    
    // تغيير لون العداد عند الاقتراب من الحد الأقصى
    if (currentLength > 900) {
        charCount.style.color = '#dc2626'; // أحمر
    } else if (currentLength > 800) {
        charCount.style.color = '#f59e0b'; // برتقالي
    } else {
        charCount.style.color = '#6b7280'; // رمادي
    }
}

function autoResizeTextarea() {
    messageInput.style.height = 'auto';
    messageInput.style.height = Math.min(messageInput.scrollHeight, 120) + 'px';
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getCurrentTime() {
    const now = new Date();
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
}

function hideWelcomeSection() {
    if (welcomeSection) {
        welcomeSection.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
        welcomeSection.style.opacity = '0';
        welcomeSection.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            welcomeSection.style.display = 'none';
        }, 500);
    }
}

// ===== وظائف التنبيهات =====
function showAlert(message, type = 'info') {
    const alertText = alertMessage.querySelector('.alert-text');
    alertText.textContent = message;
    
    // تغيير نوع التنبيه
    alertMessage.className = `alert alert-${type}`;
    
    // عرض التنبيه
    alertContainer.style.display = 'block';
    
    // إخفاء التنبيه تلقائياً بعد 5 ثوان
    setTimeout(() => {
        hideAlert();
    }, 5000);
}

function hideAlert() {
    if (alertContainer) {
        alertContainer.style.display = 'none';
    }
}

// ===== وظائف التحميل =====
function showLoadingIndicator() {
    if (loadingOverlay) {
        loadingOverlay.style.display = 'flex';
    }
    
    // تعطيل زر الإرسال
    sendButton.disabled = true;
    sendButton.style.opacity = '0.5';
}

function hideLoadingIndicator() {
    if (loadingOverlay) {
        loadingOverlay.style.display = 'none';
    }
    
    // تفعيل زر الإرسال
    sendButton.disabled = false;
    sendButton.style.opacity = '1';
}

// ===== APIs المستقبلية (تعليقات للتطوير) =====

/*
// ===== ربط OpenEvidence API للاستفسارات الطبية =====
async function callOpenEvidenceAPI(query) {
    try {
        const response = await fetch('https://api.openevidence.com/v1/query', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_OPENEVIDENCE_API_KEY'
            },
            body: JSON.stringify({
                query: query,
                language: 'ar',
                max_results: 3,
                include_sources: true
            })
        });
        
        const data = await response.json();
        return formatMedicalResponse(data);
        
    } catch (error) {
        console.error('خطأ في استدعاء OpenEvidence API:', error);
        return 'عذراً، حدث خطأ في الحصول على المعلومات الطبية. يرجى المحاولة مرة أخرى.';
    }
}

function formatMedicalResponse(apiData) {
    // تنسيق الرد الطبي من OpenEvidence
    let response = apiData.answer || 'لم أتمكن من العثور على معلومات محددة.';
    
    if (apiData.sources && apiData.sources.length > 0) {
        response += '\n\nالمصادر:\n';
        apiData.sources.forEach((source, index) => {
            response += `${index + 1}. ${source.title} - ${source.journal}\n`;
        });
    }
    
    response += '\n\n⚠️ هذه المعلومات للإرشاد فقط ولا تغني عن استشارة طبيب مختص.';
    
    return response;
}
*/

/*
// ===== ربط ChatGPT API للاستفسارات الإدارية =====
async function callChatGPTAPI(query) {
    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_OPENAI_API_KEY'
            },
            body: JSON.stringify({
                model: 'gpt-4',
                messages: [
                    {
                        role: 'system',
                        content: 'أنت عزّام، مساعد ذكي للتجمع الصحي. تجيب على الاستفسارات الإدارية بطريقة مهذبة ومفيدة باللغة العربية.'
                    },
                    {
                        role: 'user',
                        content: query
                    }
                ],
                max_tokens: 500,
                temperature: 0.7
            })
        });
        
        const data = await response.json();
        return data.choices[0].message.content;
        
    } catch (error) {
        console.error('خطأ في استدعاء ChatGPT API:', error);
        return 'عذراً، حدث خطأ في معالجة استفسارك. يرجى المحاولة مرة أخرى أو التواصل مع خدمة العملاء.';
    }
}
*/

// ===== تصدير الوظائف للاختبار (اختياري) =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        classifyMessage,
        medicalKeywords,
        administrativeKeywords
    };
}

// ===== رسائل التطوير =====
console.log('🤖 عزّام جاهز للخدمة!');
console.log('📋 الميزات المتاحة:');
console.log('   ✅ تصنيف الرسائل (طبي/إداري)');
console.log('   ✅ واجهة دردشة تفاعلية');
console.log('   ✅ تصميم متجاوب');
console.log('   ⏳ ربط APIs (قيد التطوير)');
console.log('');
console.log('🔧 للمطورين:');
console.log('   - ابحث عن "TODO" في الكود لأماكن ربط APIs');
console.log('   - استخدم callOpenEvidenceAPI() للاستفسارات الطبية');
console.log('   - استخدم callChatGPTAPI() للاستفسارات الإدارية');

