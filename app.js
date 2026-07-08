const clients = [
  {
    id:1,
    name:"Isabel",
    phone:"600 000 000",
    email:"isabel@email.com",
    notes:"Tendinitis, molestias de rodilla, condromalacia y dolor por caída anterior.",
    last:"07/07/2026 - hombro derecho y rodilla. Pendiente revisar evolución."
  },
  {
    id:2,
    name:"María López",
    phone:"611 111 111",
    email:"maria@email.com",
    notes:"Dolor cervical y tensión en espalda alta.",
    last:"10/07/2026 - masaje descontracturante cervical."
  },
  {
    id:3,
    name:"Ana Martín",
    phone:"622 222 222",
    email:"ana@email.com",
    notes:"Drenaje linfático. Pago parcial pendiente.",
    last:"11/07/2026 - drenaje linfático. Pendiente 20 euros."
  }
];

const histories = {
  "1":[
    ["30/06/2026","Dolor en hombro derecho","Hombro y cervicales","Descarga muscular suave","Revisar evolución"],
    ["07/07/2026","Tendinitis y molestias de rodilla","Hombro derecho y rodilla","Descarga, movilidad y revisión de rodilla","Comprobar evolución próxima cita"]
  ],
  "2":[
    ["10/07/2026","Dolor cervical","Cuello y espalda alta","Masaje descontracturante","Revisar tensión cervical"]
  ],
  "3":[
    ["11/07/2026","Retención de líquidos","Piernas","Drenaje linfático","Pendiente de pago parcial"]
  ]
};

const titles = {
  inicio:["Inicio","Resumen general de La Ancestral"],
  clientes:["Clientes","Fichas, datos importantes e historial"],
  citas:["Citas","Control de agenda y citas próximas"],
  historial:["Historial de tratamientos","Qué se hizo en cada sesión y cómo evoluciona"],
  pagos:["Pagos","Control de pagos completos y pendientes"],
  bonos:["Bonos regalo","Bonos disponibles, usados y caducados"],
  yoga:["Sesiones de yoga","Turnos, inscritos y plazas libres"]
};

document.querySelectorAll(".nav").forEach(btn => {
  btn.addEventListener("click", () => go(btn.dataset.section));
});

function go(section){
  document.querySelectorAll(".nav").forEach(b => b.classList.toggle("active", b.dataset.section === section));
  document.querySelectorAll(".section").forEach(s => s.classList.toggle("active", s.id === section));
  document.getElementById("pageTitle").textContent = titles[section][0];
  document.getElementById("pageSubtitle").textContent = titles[section][1];
  if(section === "clientes") renderClients();
  if(section === "historial") renderHistory();
}

function renderClients(){
  const q = (document.getElementById("clientSearch")?.value || "").toLowerCase();
  const box = document.getElementById("clientList");
  box.innerHTML = "";

  clients
    .filter(c => c.name.toLowerCase().includes(q))
    .forEach(c => {
      const div = document.createElement("div");
      div.className = "person";
      div.innerHTML = `<h4>${c.name}</h4><p>Teléfono: ${c.phone}</p><p>${c.notes}</p>`;
      div.onclick = () => showClient(c.id);
      box.appendChild(div);
    });
}

function showClient(id){
  const c = clients.find(x => x.id === id);
  document.getElementById("clientDetail").innerHTML = `
    <h3>${c.name}</h3>
    <p><strong>Teléfono:</strong> ${c.phone}</p>
    <p><strong>Email:</strong> ${c.email}</p>
    <p><strong>Observaciones importantes:</strong><br>${c.notes}</p>
    <p><strong>Última sesión:</strong><br>${c.last}</p>
    <button onclick="go('historial')">Ver historial completo</button>
  `;
}

function renderHistory(){
  const id = document.getElementById("historySelect").value;
  const box = document.getElementById("historyBox");
  box.innerHTML = histories[id].map(h => `
    <div class="person">
      <h4>${h[0]}</h4>
      <p><strong>Motivo:</strong> ${h[1]}</p>
      <p><strong>Zona tratada:</strong> ${h[2]}</p>
      <p><strong>Realizado:</strong> ${h[3]}</p>
      <p><strong>Pendiente:</strong> ${h[4]}</p>
    </div>
  `).join("");
}

function openClientForm(){
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal(){
  document.getElementById("modal").classList.add("hidden");
}

function saveFakeClient(){
  const name = document.getElementById("newName").value || "Nuevo cliente";
  const phone = document.getElementById("newPhone").value || "Sin teléfono";
  const notes = document.getElementById("newNotes").value || "Sin observaciones";

  clients.push({
    id: clients.length + 1,
    name,
    phone,
    email:"sin@email.com",
    notes,
    last:"Sin sesiones registradas todavía."
  });

  closeModal();
  renderClients();
  alert("Cliente añadido en la demo. En la aplicación real quedaría guardado en la base de datos.");
}

function alertDemo(text){
  alert(text);
}

renderClients();
renderHistory();
