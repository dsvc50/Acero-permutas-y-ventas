document.addEventListener("DOMContentLoaded", () => {

  // ======================
  // 📸 IMÁGENES PERMUTA
  // ======================
  const inputImagenes = document.getElementById("imagenesPermuta");
  const preview = document.getElementById("previewPermuta");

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

  // validacion telefono
    const telefono = form.querySelector('input[type="tel"]');

  if (!/^[0-9]{7,15}$/.test(telefono.value)) {
    telefono.style.border = "2px solid red";
    alert("El teléfono solo debe contener números (7 a 15 dígitos)");
    return;
  }
  
  // validacion presupuesto mayor y menor
  const min = document.getElementById("presupuestoMin");
  const max = document.getElementById("presupuestoMax");

  const valorMin = parseFloat(min.value);
  const valorMax = parseFloat(max.value);

  if (valorMin > valorMax) {
  min.style.border = "2px solid red";
  max.style.border = "2px solid red";

  alert("El presupuesto mínimo no puede ser mayor que el máximo");
  return;
  
  }
  
  if (valorMin < 0 || valorMax < 0) {
  alert("El presupuesto no puede ser negativo");
  return;
  }

  alert("Formulario enviado correctamente 🚀");

  form.reset();

  // limpiar bordes
  inputs.forEach(input => {
  input.style.border = "1px solid #ccc";
  });

  // limpiar imágenes
  imagenes = [];
  preview.innerHTML = "";

  });


});
