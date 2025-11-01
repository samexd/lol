// ======================
// --- ŞAGIRD MƏLUMATLARI --- 
// ======================
const students = [
  {id:1,name:"Aydın Məmmədov",major:"Proqramlaşdırma",img:"https://i.pravatar.cc/150?img=12",social:{facebook:"#",instagram:"#",linkedin:"#"}},
  {id:2,name:"Elvin Quliyev",major:"Riyaziyyat",img:"https://i.pravatar.cc/150?img=32",social:{facebook:"#",instagram:"#",linkedin:"#"}},
  {id:3,name:"Leyla Həsənova",major:"Fizika",img:"https://i.pravatar.cc/150?img=44",social:{facebook:"#",instagram:"#",linkedin:"#"}},
  {id:4,name:"Zaur Əliyev",major:"Proqramlaşdırma",img:"https://i.pravatar.cc/150?img=20",social:{facebook:"#",instagram:"#",linkedin:"#"}},
  {id:5,name:"Nərgiz İsmayılova",major:"Riyaziyyat",img:"https://i.pravatar.cc/150?img=59",social:{facebook:"#",instagram:"#",linkedin:"#"}}
];

const studentsGrid = document.getElementById('students-grid');
const studentFilters = document.getElementById('student-filters');
const studentSearch = document.getElementById('student-search');
const addCategoryInput = document.getElementById('new-student-category');
const addCategoryBtn = document.getElementById('add-category-btn');

let studentCats = students ? [...new Set(students.map(s=>s.major))] : [];

function renderStudentFilters(){
  if(!studentFilters) return;
  studentFilters.innerHTML='';
  const allBtn = document.createElement('button'); allBtn.className='filter-btn active'; allBtn.textContent='Hamısı'; allBtn.dataset.cat='all';
  studentFilters.appendChild(allBtn);
  allBtn.addEventListener('click', ()=>{ setActive(studentFilters,allBtn); renderStudents(); });

  studentCats.forEach(cat=>{
    const btn = document.createElement('button');
    btn.className='filter-btn'; btn.textContent=cat; btn.dataset.cat=cat;
    btn.addEventListener('click', ()=>{ setActive(studentFilters,btn); renderStudents(cat); });
    studentFilters.appendChild(btn);
  });
}

function setActive(container,btn){
  container.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}

function renderStudents(filter){
  if(!studentsGrid) return;
  const q = studentSearch ? studentSearch.value.trim().toLowerCase() : '';
  let data = [...students];
  if(filter && filter!=='all') data = data.filter(s=>s.major===filter);
  if(q) data = data.filter(s=>s.name.toLowerCase().includes(q));

  studentsGrid.innerHTML='';
  if(!data.length){ studentsGrid.innerHTML='<p class="muted">Uyğun şagird tapılmadı.</p>'; return; }

  data.forEach(s=>{
    const card = document.createElement('div'); card.className='card';
    card.innerHTML = `
      <img src="${s.img}" alt="${s.name}">
      <h3>${s.name}</h3>
      <p>${s.major}</p>
      <div class="social">
        <a href="${s.social.facebook}" target="_blank">Fb</a>
        <a href="${s.social.instagram}" target="_blank">Ig</a>
        <a href="${s.social.linkedin}" target="_blank">Ln</a>
      </div>
    `;
    studentsGrid.appendChild(card);
  });
}

// Add new category
if(addCategoryBtn){
  addCategoryBtn.addEventListener('click', ()=>{
    const v = addCategoryInput.value.trim();
    if(!v) return alert('Kateqoriya yazın.');
    if(studentCats.includes(v)){ alert('Bu kateqoriya artıq mövcuddur.'); addCategoryInput.value=''; return; }
    studentCats.push(v);
    renderStudentFilters();
    addCategoryInput.value='';
  });
}

if(studentSearch){
  studentSearch.addEventListener('input', ()=>{
    const active = studentFilters.querySelector('.filter-btn.active');
    const cat = active ? active.dataset.cat : 'all';
    renderStudents(cat);
  });
}

// Initialize student section
renderStudentFilters();
renderStudents();

// ======================
// --- XATIRƏLƏR MƏLUMATLARI ---
const memories = [
  {id:1,title:"Səyahət",category:"Səyahət",img:"https://picsum.photos/300/200?random=1"},
  {id:2,title:"Tədbir",category:"Tədbir",img:"https://picsum.photos/300/200?random=2"},
  {id:3,title:"Dərs günü",category:"Dərs günü",img:"https://picsum.photos/300/200?random=3"},
  {id:4,title:"Səyahət",category:"Səyahət",img:"https://picsum.photos/300/200?random=4"},
  {id:5,title:"Tədbir",category:"Tədbir",img:"https://picsum.photos/300/200?random=5"}
];

const memoryGrid = document.getElementById('memory-grid');
const memoryFilters = document.getElementById('memory-filters');

let memoryCats = memories ? [...new Set(memories.map(m=>m.category))] : [];

function renderMemoryFilters(){
  if(!memoryFilters) return;
  memoryFilters.innerHTML='';
  const allBtn = document.createElement('button'); allBtn.className='filter-btn active'; allBtn.textContent='Hamısı'; allBtn.dataset.cat='all';
  memoryFilters.appendChild(allBtn);
  allBtn.addEventListener('click', ()=>{ setActive(memoryFilters,allBtn); renderMemories(); });

  memoryCats.forEach(cat=>{
    const btn = document.createElement('button');
    btn.className='filter-btn'; btn.textContent=cat; btn.dataset.cat=cat;
    btn.addEventListener('click', ()=>{ setActive(memoryFilters,btn); renderMemories(cat); });
    memoryFilters.appendChild(btn);
  });
}

function renderMemories(filter){
  if(!memoryGrid) return;
  let data = [...memories];
  if(filter && filter!=='all') data = data.filter(m=>m.category===filter);

  memoryGrid.innerHTML='';
  if(!data.length){ memoryGrid.innerHTML='<p class="muted">Uyğun xatirə tapılmadı.</p>'; return; }

  data.forEach(m=>{
    const card = document.createElement('div'); card.className='card memory-card';
    card.innerHTML = `
      <img src="${m.img}" alt="${m.title}" class="memory-img">
      <h3>${m.title}</h3>
    `;
    memoryGrid.appendChild(card);

    // Lightbox aç
    card.querySelector('.memory-img').addEventListener('click', ()=>{
      openLightbox(m.img);
    });
  });
}

// ======================
// --- LIGHTBOX ---
let lightboxEl = null;
function openLightbox(src){
  if(lightboxEl) return;
  lightboxEl = document.createElement('div');
  lightboxEl.className = 'lightbox';
  lightboxEl.innerHTML = `<img src="${src}" alt="Lightbox"><span class="close-lightbox">&times;</span>`;
  document.body.appendChild(lightboxEl);
  lightboxEl.querySelector('.close-lightbox').addEventListener('click', closeLightbox);
  lightboxEl.addEventListener('click', (e)=>{
    if(e.target===lightboxEl) closeLightbox();
  });
}
function closeLightbox(){
  if(lightboxEl){ document.body.removeChild(lightboxEl); lightboxEl=null; }
}

// Initialize memory section
renderMemoryFilters();
renderMemories();
