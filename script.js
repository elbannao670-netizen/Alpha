// Language Management
const WHATSAPP_NUMBER = '01552259635';
let currentLang = 'ar';

// Sample medicine data
const medicines = [
    { name: { ar: 'باراسيتامول', en: 'Paracetamol' }, description: { ar: 'مسكن للألم وخافض للحرارة', en: 'Pain reliever and fever reducer' } },
    { name: { ar: 'إيبوبروفين', en: 'Ibuprofen' }, description: { ar: 'مضاد للالتهابات ومسكن للألم', en: 'Anti-inflammatory and pain reliever' } },
    { name: { ar: 'أموكسيسيلين', en: 'Amoxicillin' }, description: { ar: 'مضاد حيوي واسع الطيف', en: 'Broad-spectrum antibiotic' } },
    { name: { ar: 'أوميبرازول', en: 'Omeprazole' }, description: { ar: 'علاج قرحة المعدة والحرقة', en: 'Treats stomach ulcers and heartburn' } },
    { name: { ar: 'لوراتادين', en: 'Loratadine' }, description: { ar: 'مضاد للهستامين لعلاج الحساسية', en: 'Antihistamine for allergy treatment' } },
    { name: { ar: 'أتروفينتين', en: 'Atorvastatin' }, description: { ar: 'خافض للكوليسترول', en: 'Cholesterol lowering medication' } },
    { name: { ar: 'ميتفورمين', en: 'Metformin' }, description: { ar: 'علاج السكري من النوع الثاني', en: 'Type 2 diabetes treatment' } },
    { name: { ar: 'أملوديبين', en: 'Amlodipine' }, description: { ar: 'خافض لضغط الدم', en: 'Blood pressure lowering medication' } },
    { name: { ar: 'سيتريزين', en: 'Cetirizine' }, description: { ar: 'مضاد للهستامين', en: 'Antihistamine' } },
    { name: { ar: 'أسبرين', en: 'Aspirin' }, description: { ar: 'مسكن للألم ومضاد للتجلط', en: 'Pain reliever and antiplatelet' } },
];

// Initialize language
function initLanguage() {
    const langBtn = document.getElementById('langBtn');
    const html = document.documentElement;
    
    langBtn.addEventListener('click', toggleLanguage);
    updateLanguage();
}

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    updateLanguage();
}

function updateLanguage() {
    const html = document.documentElement;
    html.setAttribute('lang', currentLang);
    html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    
    // Update all elements with data attributes
    document.querySelectorAll('[data-ar], [data-en]').forEach(element => {
        const text = currentLang === 'ar' ? element.getAttribute('data-ar') : element.getAttribute('data-en');
        if (text) {
            element.textContent = text;
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-ar-placeholder], [data-en-placeholder]').forEach(element => {
        const placeholder = currentLang === 'ar' ? 
            element.getAttribute('data-ar-placeholder') : 
            element.getAttribute('data-en-placeholder');
        if (placeholder) {
            element.setAttribute('placeholder', placeholder);
        }
    });
    
    // Update language button
    const langTextAr = document.querySelector('.lang-text-ar');
    const langTextEn = document.querySelector('.lang-text-en');
    if (currentLang === 'ar') {
        langTextAr.textContent = 'English';
        langTextAr.style.display = 'inline';
        langTextEn.style.display = 'none';
    } else {
        langTextEn.textContent = 'العربية';
        langTextEn.style.display = 'inline';
        langTextAr.style.display = 'none';
    }
}

// Medicine Search
function initMedicineSearch() {
    const searchInput = document.getElementById('medicineSearch');
    const searchBtn = document.getElementById('searchBtn');
    const searchResults = document.getElementById('searchResults');
    
    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        searchResults.innerHTML = '';
        
        if (query.length < 2) {
            return;
        }
        
        const results = medicines.filter(medicine => {
            const nameAr = medicine.name.ar.toLowerCase();
            const nameEn = medicine.name.en.toLowerCase();
            return nameAr.includes(query) || nameEn.includes(query);
        });
        
        if (results.length === 0) {
            const noResults = document.createElement('p');
            noResults.textContent = currentLang === 'ar' ? 'لا توجد نتائج' : 'No results found';
            noResults.style.textAlign = 'center';
            noResults.style.padding = '20px';
            noResults.style.color = '#999';
            searchResults.appendChild(noResults);
            return;
        }
        
        results.forEach(medicine => {
            const card = document.createElement('div');
            card.className = 'medicine-card';
            card.innerHTML = `
                <h4>${medicine.name[currentLang]}</h4>
                <p style="font-size: 0.9rem; color: #666;">${medicine.description[currentLang]}</p>
            `;
            card.addEventListener('click', () => {
                document.getElementById('medicineName').value = medicine.name[currentLang];
                searchResults.innerHTML = '';
                searchInput.value = '';
            });
            searchResults.appendChild(card);
        });
    }
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// File Upload
let uploadedFilePreview = null;

function initFileUpload() {
    const fileInput = document.getElementById('prescriptionUpload');
    const fileName = document.getElementById('fileName');
    const fileUploadWrapper = fileInput.closest('.file-upload-wrapper');
    
    // Create preview container if it doesn't exist
    let previewContainer = fileUploadWrapper.querySelector('.file-preview');
    if (!previewContainer) {
        previewContainer = document.createElement('div');
        previewContainer.className = 'file-preview';
        previewContainer.style.display = 'none';
        fileUploadWrapper.appendChild(previewContainer);
    }
    
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            fileName.textContent = file.name;
            
            // Create preview for images
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    previewContainer.innerHTML = `
                        <img src="${e.target.result}" alt="Preview" style="max-width: 100%; max-height: 200px; border-radius: 8px; margin-top: 10px;">
                        <button type="button" class="remove-file-btn" style="margin-top: 10px; padding: 8px 15px; background: #dc3545; color: white; border: none; border-radius: 5px; cursor: pointer;">
                            ${currentLang === 'ar' ? 'إزالة' : 'Remove'}
                        </button>
                    `;
                    previewContainer.style.display = 'block';
                    
                    // Remove file handler
                    previewContainer.querySelector('.remove-file-btn').addEventListener('click', () => {
                        fileInput.value = '';
                        fileName.textContent = '';
                        previewContainer.style.display = 'none';
                        previewContainer.innerHTML = '';
                        uploadedFilePreview = null;
                    });
                    
                    uploadedFilePreview = e.target.result;
                };
                reader.readAsDataURL(file);
            } else {
                previewContainer.style.display = 'none';
                uploadedFilePreview = null;
            }
        } else {
            fileName.textContent = '';
            previewContainer.style.display = 'none';
            previewContainer.innerHTML = '';
            uploadedFilePreview = null;
        }
    });
}

// Form Submission
function initFormSubmission() {
    const form = document.getElementById('orderForm');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('customerName').value,
            address: document.getElementById('customerAddress').value,
            phone: document.getElementById('customerPhone').value,
            medicine: document.getElementById('medicineName').value,
            notes: document.getElementById('notes').value,
            prescription: document.getElementById('prescriptionUpload').files[0]
        };
        
        // Create WhatsApp message
        let message = '';
        if (currentLang === 'ar') {
            message = `مرحباً، أنا ${formData.name}\n`;
            message += `رقم التواصل: ${formData.phone}\n`;
            message += `العنوان: ${formData.address}\n`;
            if (formData.medicine) {
                message += `اسم الدواء: ${formData.medicine}\n`;
            }
            if (formData.notes) {
                message += `ملاحظات: ${formData.notes}\n`;
            }
            if (formData.prescription) {
                message += `تم رفع روشتة: ${formData.prescription.name}`;
            }
        } else {
            message = `Hello, I am ${formData.name}\n`;
            message += `Phone Number: ${formData.phone}\n`;
            message += `Address: ${formData.address}\n`;
            if (formData.medicine) {
                message += `Medicine Name: ${formData.medicine}\n`;
            }
            if (formData.notes) {
                message += `Notes: ${formData.notes}\n`;
            }
            if (formData.prescription) {
                message += `Prescription uploaded: ${formData.prescription.name}`;
            }
        }
        
        // Encode message for WhatsApp
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        // Note: WhatsApp Web API doesn't support file uploads directly via URL
        // We'll open WhatsApp with the message and inform the user about the file
        if (formData.prescription) {
            const fileInfo = currentLang === 'ar' 
                ? `\n\nملاحظة: يرجى إرفاق صورة الروشتة يدوياً بعد إرسال هذه الرسالة.\nاسم الملف: ${formData.prescription.name}`
                : `\n\nNote: Please attach the prescription image manually after sending this message.\nFile name: ${formData.prescription.name}`;
            
            const fullMessage = encodeURIComponent(message + fileInfo);
            const whatsappUrlWithFile = `https://wa.me/${WHATSAPP_NUMBER}?text=${fullMessage}`;
            
            // Open WhatsApp with message
            window.open(whatsappUrlWithFile, '_blank');
            
            // Show alert with instructions
            setTimeout(() => {
                alert(currentLang === 'ar' 
                    ? 'تم فتح الواتساب مع الرسالة. يرجى إرفاق صورة الروشتة يدوياً بعد إرسال الرسالة.' 
                    : 'WhatsApp has been opened with the message. Please attach the prescription image manually after sending the message.');
            }, 500);
        } else {
            // Open WhatsApp with message
            window.open(whatsappUrl, '_blank');
        }
        
        // Reset form after a delay
        setTimeout(() => {
            form.reset();
            document.getElementById('fileName').textContent = '';
            const previewContainer = document.querySelector('.file-preview');
            if (previewContainer) {
                previewContainer.style.display = 'none';
                previewContainer.innerHTML = '';
            }
            uploadedFilePreview = null;
        }, 1000);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initMedicineSearch();
    initFileUpload();
    initFormSubmission();
});
