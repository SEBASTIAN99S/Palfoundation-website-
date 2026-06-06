(function(){
  const serviceButtons = document.querySelectorAll('[data-service]');
  const modal = document.getElementById('formModal');
  const closeModal = document.getElementById('closeModal');
  const serviceTitle = document.getElementById('serviceTitle');
  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const nextBtn = document.getElementById('nextBtn');
  const backBtn = document.getElementById('backBtn');
  const applicationForm = document.getElementById('applicationForm');
  const requiredDocsContainer = document.getElementById('requiredDocs');
  const thankYou = document.getElementById('thankYou');
  const refNumberEl = document.getElementById('refNumber');

  // Map of required documents per service
  const docsMap = {
    aadhaar_new: ['Birth Certificate','Parent Aadhaar Card','Passport Size Photo'],
    aadhaar_update: ['Existing Aadhaar Card','Supporting Update Document'],
    pan: ['Aadhaar Card','Passport Size Photo'],
    voter: ['Aadhaar Card','Age Proof','Address Proof'],
    ration: ['Aadhaar Card','Address Proof','Family Details'],
    birth: ['Parents Aadhaar','Hospital Record'],
    death: ['Doctor Certificate','Family Documents'],
    domicile: ['Residence Proof','School Leaving Certificate'],
    school_admission: ['Birth Certificate','Previous Report Card','Address Proof','Photos'],
    scholarship: ['Income Certificate','Caste Certificate','Marksheet','Bank Passbook','Aadhaar Card'],
    income_cert: ['Aadhaar Card','Address Proof','Self Declaration'],
    bonafide: ['School ID','Marksheet'],
    duplicate_marksheet: ['Aadhaar Card','Application Letter','Affidavit'],
    competitive_exam: ['Educational Documents','Photo','Signature','Aadhaar Card'],
    widow_pension: ['Death Certificate','Aadhaar Card','Bank Passbook'],
    maternity: ['Aadhaar Card','Pregnancy Proof','Bank Passbook','Ration Card'],
    sukanya: ['Birth Certificate','Aadhaar Card','Bank Passbook'],
    mm_ladki: ['Birth Certificate','Aadhaar Card'],
    pm_matru: ['Aadhaar Card','Pregnancy Proof'],
    lek_ladki: ['Birth Certificate','Aadhaar Card'],
    marriage_cert: ['Bride Aadhaar','Groom Aadhaar','Photos','Age Proof','Address Proof'],
    ayushman: ['Aadhaar Card','Ration Card','Income Proof'],
    health_card: ['Aadhaar Card','Address Proof','Mobile Number'],
    vaccination: ['Aadhaar Card','Mobile Number','Birth Certificate'],
    medical_cert: ['Doctor Report','Aadhaar Card'],
    mj_jar: ['Aadhaar Card'],
    disability: ['Medical Report','Aadhaar Card','Passport Photo'],
    govt_jobs: ['Educational Documents','Aadhaar Card','Photo','Signature'],
    labour_card: ['Aadhaar Card','Address Proof','Work Related Documents'],
    pension: ['Aadhaar Card','Bank Passbook','Supporting Proof'],
    farmer: ['Land Documents','Aadhaar Card','Bank Passbook'],
    lpg: ['Aadhaar Card','Address Proof','Bank Passbook'],
    online_forms: ['Aadhaar Card','Required Documents'],
    scanning: ['Original Documents'],
    digilocker: ['Aadhaar Card','Mobile Number'],
    email: ['Mobile Number'],
    gov_portal: ['Aadhaar Card']
  };

  let currentServiceKey = null;

  function openModalForService(key, label){
    currentServiceKey = key;
    serviceTitle.textContent = 'Apply — ' + label;
    step1.classList.remove('hidden');
    step2.classList.add('hidden');
    thankYou.classList.add('hidden');
    applicationForm.reset();
    requiredDocsContainer.innerHTML = '';
    // disable next until valid
    nextBtn.disabled = true;
    modal.classList.remove('hidden');
  }

  serviceButtons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      openModalForService(btn.getAttribute('data-service'), btn.textContent.trim());
    });
  });

  closeModal.addEventListener('click', ()=>{ modal.classList.add('hidden'); });
  modal.addEventListener('click', (e)=>{ if(e.target===modal) modal.classList.add('hidden'); });

  // validation for step1: require certain fields
  const requiredFields = ['fullName','mobile','address','city','state','dob','age'];
  function validateStep1(){
    const fd = new FormData(applicationForm);
    for(const name of requiredFields){
      const v = fd.get(name);
      if(!v || String(v).trim()==='') return false;
    }
    // mobile basic check
    const mobile = fd.get('mobile')||'';
    if(!/^\d{10}$/.test(mobile)) return false;
    return true;
  }

  applicationForm.addEventListener('input', ()=>{ nextBtn.disabled = !validateStep1(); });

  nextBtn.addEventListener('click', ()=>{
    if(!validateStep1()) return;
    // render required docs for currentServiceKey
    const docs = docsMap[currentServiceKey] || ['Aadhaar Card'];
    requiredDocsContainer.innerHTML = '';
    docs.forEach(d=>{
      const id = 'doc_'+d.replace(/\s+/g,'_').toLowerCase();
      const label = document.createElement('label');
      label.innerHTML = `${d}<input type=\"file\" name=\"${id}\" required />`;
      requiredDocsContainer.appendChild(label);
    });
    step1.classList.add('hidden');
    step2.classList.remove('hidden');
  });

  backBtn.addEventListener('click', ()=>{
    step2.classList.add('hidden');
    step1.classList.remove('hidden');
  });

  applicationForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    // collect data (for demo we just show thank you)
    const ref = generateRef();
    refNumberEl.textContent = 'Reference Number: ' + ref;
    step1.classList.add('hidden');
    step2.classList.add('hidden');
    thankYou.classList.remove('hidden');
    // Optionally: here you'd send data to server via fetch
    // clear currentServiceKey
    currentServiceKey = null;
  });

  function generateRef(){
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth()+1).padStart(2,'0');
    const d = String(now.getDate()).padStart(2,'0');
    const hh = String(now.getHours()).padStart(2,'0');
    const mm = String(now.getMinutes()).padStart(2,'0');
    const ss = String(now.getSeconds()).padStart(2,'0');
    const rand = Math.floor(1000+Math.random()*9000);
    return `PAL-${y}${m}${d}-${hh}${mm}${ss}-${rand}`;
  }

})();
