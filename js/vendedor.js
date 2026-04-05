document.addEventListener("DOMContentLoaded", () => {

  // ======================
  // 🗺️ MAPA
  // ======================
  var map = L.map('map').setView([4.7110, -74.0721], 12);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
  }).addTo(map);

  var marker;

  map.on('click', function(e) {
    var lat = e.latlng.lat;
    var lng = e.latlng.lng;

    if (marker) {
      marker.setLatLng(e.latlng);
    } else {
      marker = L.marker(e.latlng).addTo(map);
    }

    document.getElementById("ubicacion").value = lat + ", " + lng;
  });



  // ======================
  // 📸 IMÁGENES
  // ======================
  const inputImagenes = document.getElementById("imagenes");
  const preview = document.getElementById("preview");

  let imagenes = [];

  inputImagenes.addEventListener("change", function(event) {
    const files = Array.from(event.target.files);

    if (imagenes.length + files.length > 10) {
      alert("Máximo 10 imágenes");
      return;
    }

    files.forEach(file => {
  if (!file.type.startsWith("image/")) {
    alert(`El archivo ${file.name} no es una imagen válida`);
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    alert(`La imagen ${file.name} supera los 5MB`);
    return;
  }
  imagenes.push(file);
  });


    renderPreview();
    inputImagenes.value = "";
  });

  function renderPreview() {
    preview.innerHTML = "";

    imagenes.forEach((file, index) => {
      const reader = new FileReader();

      reader.onload = function(e) {
        const div = document.createElement("div");
        div.classList.add("preview-item");

        const img = document.createElement("img");
        img.src = e.target.result;

        const btn = document.createElement("button");
        btn.innerText = "×";

        btn.onclick = () => {
          imagenes.splice(index, 1);
          renderPreview();
        };

        div.appendChild(img);
        div.appendChild(btn);
        preview.appendChild(div);
      };

      reader.readAsDataURL(file);
    });
  }



  // ======================
  // ✅ VALIDACIÓN FORMULARIO
  // ======================
  const form = document.getElementById("formVender") || document.getElementById("formComprar");

  form.addEventListener("submit", function(e) {
  e.preventDefault();

  let valido = true;

  const inputs = form.querySelectorAll("input, select, textarea");

  inputs.forEach(input => {
    if (input.type === "file") return;

    if (!input.hasAttribute("required")) return;

    if (input.value.trim() === "") {
      input.style.border = "2px solid red";
      valido = false;
    } else {
      input.style.border = "1px solid #ccc";
    }
  });

  if (!valido) {
    alert("Completa todos los campos");
    return;
  }

    const telefono = form.querySelector('input[type="tel"]');

  if (!/^[0-9]{7,15}$/.test(telefono.value)) {
    telefono.style.border = "2px solid red";
    alert("El teléfono solo debe contener números (7 a 15 dígitos)");
    return;
  }


  alert("Formulario enviado correctamente 🚀");

  // limpiar formulario
form.reset();

// limpiar bordes
inputs.forEach(input => {
  input.style.border = "1px solid #ccc";
});

// limpiar imágenes
imagenes = [];
preview.innerHTML = "";

// limpiar mapa (solo vender)
if (typeof marker !== "undefined" && marker) {
  map.removeLayer(marker);
}

});

});
