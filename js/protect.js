// ==========================================================================
// Ambient particle field (reuses the contact page pattern)
// ==========================================================================
const particleField = document.getElementById('particleField');
if (particleField) {
    const count = 40;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('span');
        p.className = 'particle';
        const left = Math.random() * 100;
        const duration = 10 + Math.random() * 20;
        const delay = Math.random() * 20;
        const drift = (Math.random() * 80 - 40).toFixed(0) + 'px';
        const size = (1.5 + Math.random() * 2.5).toFixed(1) + 'px';
        p.style.left = left + 'vw';
        p.style.width = size;
        p.style.height = size;
        p.style.setProperty('--drift', drift);
        p.style.animationDuration = duration + 's';
        p.style.animationDelay = delay + 's';
        particleField.appendChild(p);
    }
}

// ==========================================================================
// Navbar scroll state
// ==========================================================================
const navbar = document.getElementById('navbar');
function handleScroll() {
    if (!navbar) return;
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}
window.addEventListener('scroll', handleScroll);
handleScroll();

// ==========================================================================
// Magnetic effect on buttons
// ==========================================================================
document.querySelectorAll('.btn-cta-gold, .btn-cta-outline, .btn-primary, .btn-login').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.15}px, ${y * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});

// ==========================================================================
// Category selection — click a pill, jump to and tag the form
// ==========================================================================
const categoryPills = document.querySelectorAll('.category-pill');
const selectedTag = document.getElementById('selectedCategoryTag');
const selectedTagLabel = document.getElementById('selectedCategoryLabel');
const categoryHiddenInput = document.getElementById('categoryValue');

function setCategory(pill) {
    categoryPills.forEach(p => p.classList.remove('selected'));
    pill.classList.add('selected');
    const label = pill.dataset.label;
    if (selectedTagLabel) selectedTagLabel.textContent = label;
    if (selectedTag) selectedTag.style.display = 'inline-flex';
    if (categoryHiddenInput) categoryHiddenInput.value = label;
}

categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
        setCategory(pill);
        const form = document.getElementById('protectForm');
        if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

const clearCategoryBtn = document.getElementById('clearCategory');
if (clearCategoryBtn) {
    clearCategoryBtn.addEventListener('click', () => {
        categoryPills.forEach(p => p.classList.remove('selected'));
        if (selectedTag) selectedTag.style.display = 'none';
        if (categoryHiddenInput) categoryHiddenInput.value = '';
    });
}

// ==========================================================================
// Upload zone — drag & drop + file list
// ==========================================================================
const uploadZone = document.getElementById('uploadZone');
const fileInput = document.getElementById('fileInput');
const fileList = document.getElementById('fileList');
let selectedFiles = [];

function renderFileList() {
    if (!fileList) return;
    fileList.innerHTML = '';
    selectedFiles.forEach((file, index) => {
        const item = document.createElement('div');
        item.className = 'file-item';
        item.innerHTML = `<span><i class="fa-solid fa-file-lines"></i>${file.name}</span>`;
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove-file';
        removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        removeBtn.addEventListener('click', () => {
            selectedFiles.splice(index, 1);
            renderFileList();
        });
        item.appendChild(removeBtn);
        fileList.appendChild(item);
    });
}

if (uploadZone && fileInput) {
    fileInput.addEventListener('change', () => {
        selectedFiles = selectedFiles.concat(Array.from(fileInput.files));
        renderFileList();
        fileInput.value = '';
    });

    ['dragenter', 'dragover'].forEach(evt => {
        uploadZone.addEventListener(evt, (e) => {
            e.preventDefault();
            uploadZone.classList.add('drag-over');
        });
    });

    ['dragleave', 'drop'].forEach(evt => {
        uploadZone.addEventListener(evt, (e) => {
            e.preventDefault();
            uploadZone.classList.remove('drag-over');
        });
    });

    uploadZone.addEventListener('drop', (e) => {
        const dropped = Array.from(e.dataTransfer.files || []);
        selectedFiles = selectedFiles.concat(dropped);
        renderFileList();
    });
}

// ==========================================================================
// Protect form submit
// ==========================================================================
const protectForm = document.getElementById('protectForm');
if (protectForm) {
    protectForm.addEventListener('submit', (e) => {
        e.preventDefault();

        let valid = true;
        const title = document.getElementById('assetTitle');
        const description = document.getElementById('assetDescription');

        [title, description].forEach((field) => {
            const errorEl = document.querySelector(`.field-error[data-for="${field.id}"]`);
            const bad = !field.value.trim();
            if (errorEl) errorEl.style.display = bad ? 'block' : 'none';
            field.style.borderColor = bad ? '#e08a6b' : '';
            if (bad) valid = false;
        });

        if (!document.getElementById('ownershipDeclare').checked) valid = false;

        if (!valid) return;

        console.log('Protection request submitted', {
            ...Object.fromEntries(new FormData(protectForm)),
            files: selectedFiles.map(f => f.name),
        });

        protectForm.style.display = 'none';
        document.getElementById('protectSuccess').classList.add('active');
    });
}
