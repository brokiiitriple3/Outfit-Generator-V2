document.addEventListener("DOMContentLoaded", () => {
  const hats = [];
  const torsos = [];
  const pants = [];
  const shoes = [];

  let counter = 0; // contador outfits

  function setupInput(inputId, array, listId, label) {
    const input = document.getElementById(inputId);
    input.addEventListener('change', (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length === 0) return;

      files.forEach((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          array.push(event.target.result);
          const img = document.createElement('img');
          img.src = event.target.result;
          img.alt = `${label} cargado`;
          document.getElementById(listId).appendChild(img);
        };
        reader.readAsDataURL(file);
      });

      // Permite volver a seleccionar el/los mismo(s) archivo(s) más tarde
      input.value = '';
    });
  }

  setupInput('hatInput', hats, 'hatList', 'Sombrero/gorra');
  setupInput('torsoInput', torsos, 'torsoList', 'Torso');
  setupInput('pantsInput', pants, 'pantsList', 'Pantalón');
  setupInput('shoesInput', shoes, 'shoesList', 'Zapatillas');

  // Botones de "Cargar"
  document.querySelectorAll('.upload-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      document.getElementById(targetId).click();
    });
  });

  const outfitDiv = document.getElementById('outfitPreview');
  const counterDisplay = document.getElementById('counter');
  const savedOutfitsDiv = document.getElementById('savedOutfits');

  function outfitPlaceholderHTML() {
    return `<div class="outfit-placeholder"><span>Todavía no generaste ningún outfit</span></div>`;
  }

  // Generar outfit
  document.getElementById('generateBtn').addEventListener('click', () => {
    if (torsos.length === 0 || pants.length === 0 || shoes.length === 0) {
      alert("Debes cargar torso, piernas y zapatillas.");
      return;
    }

    outfitDiv.innerHTML = '';

    // Sombrero opcional
    if (hats.length > 0 && Math.random() > 0.5) {
      const hatImg = document.createElement('img');
      hatImg.src = hats[Math.floor(Math.random() * hats.length)];
      hatImg.alt = 'Sombrero del outfit';
      hatImg.classList.add('hat');
      outfitDiv.appendChild(hatImg);
    }

    const torsoImg = document.createElement('img');
    torsoImg.src = torsos[Math.floor(Math.random() * torsos.length)];
    torsoImg.alt = 'Torso del outfit';
    torsoImg.classList.add('torso');
    outfitDiv.appendChild(torsoImg);

    const pantsImg = document.createElement('img');
    pantsImg.src = pants[Math.floor(Math.random() * pants.length)];
    pantsImg.alt = 'Pantalón del outfit';
    pantsImg.classList.add('pants');
    outfitDiv.appendChild(pantsImg);

    const shoesImg = document.createElement('img');
    shoesImg.src = shoes[Math.floor(Math.random() * shoes.length)];
    shoesImg.alt = 'Zapatillas del outfit';
    shoesImg.classList.add('shoes');
    outfitDiv.appendChild(shoesImg);

    // contador
    counter++;
    counterDisplay.textContent = `Outfits generados: ${counter}`;
  });

  // Guardar outfit en historial
  document.getElementById('saveBtn').addEventListener('click', () => {
    if (outfitDiv.querySelector('.outfit-placeholder') || outfitDiv.innerHTML.trim() === "") {
      alert("Primero genera un outfit.");
      return;
    }

    const clone = outfitDiv.cloneNode(true);
    clone.classList.remove("outfit-preview");
    clone.classList.add("saved-outfit");

    savedOutfitsDiv.appendChild(clone);
  });

  // Descargar outfit como imagen
  document.getElementById('downloadBtn').addEventListener('click', () => {
    if (outfitDiv.querySelector('.outfit-placeholder') || outfitDiv.innerHTML.trim() === "") {
      alert("Primero genera un outfit.");
      return;
    }

    if (typeof html2canvas !== 'function') {
      alert("No se pudo generar la imagen. Falta cargar la librería html2canvas.");
      return;
    }

    html2canvas(outfitDiv).then(canvas => {
      const link = document.createElement("a");
      link.download = "outfit.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  });

  // ==== Mapa de locales cercanos ====
  const map = L.map('map').setView([-34.5545, -58.7100], 15);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  const principalIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [35, 35],
    iconAnchor: [17, 35],
    popupAnchor: [0, -35]
  });

  const principal = {
    nombre: 'Tienda Principal',
    coordenadas: [-34.5545, -58.7100],
    descripcion: 'Tu tienda favorita en la zona de las 5 esquinas de Grand Bourg.'
  };

  L.marker(principal.coordenadas, { icon: principalIcon }).addTo(map)
    .bindPopup(`<b>${principal.nombre}</b><br>${principal.descripcion}`)
    .openPopup();

  const tiendasCercanas = [
    { nombre: 'Todomoda', coordenadas: [-34.5548, -58.7095], descripcion: 'Moda casual y urbana.' },
    { nombre: 'Intimamente moda', coordenadas: [-34.5542, -58.7105], descripcion: 'Ropa femenina y accesorios.' },
    { nombre: 'Dash', coordenadas: [-34.5540, -58.7098], descripcion: 'Zapatillas, ropa deportiva y más.' },
    { nombre: 'Sergio dis', coordenadas: [-34.5547, -58.7103], descripcion: 'Ropa para jóvenes y adolescentes.' }
  ];

  tiendasCercanas.forEach(tienda => {
    L.marker(tienda.coordenadas).addTo(map)
      .bindPopup(`<b>${tienda.nombre}</b><br>${tienda.descripcion}`);
  });

  // ==== Compartir outfit en Twitter ====
  document.getElementById('shareBtn').addEventListener('click', () => {
    if (outfitDiv.querySelector('.outfit-placeholder') || outfitDiv.innerHTML.trim() === "") {
      alert("Primero genera un outfit para compartir.");
      return;
    }
    const url = encodeURIComponent("https://tu-sitio.com");
    const text = encodeURIComponent("Mirá mi outfit generado con Outfit Generator!");
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
  });
});
