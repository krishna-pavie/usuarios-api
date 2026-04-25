class UsuariosAPI {

  constructor() {
    this.usuarios = [];
    this.cargarDatos();
  }

  //cargar datos de api
  cargarDatos() {
    const xhr = new XMLHttpRequest();

    xhr.open("GET", "https://jsonplaceholder.typicode.com/users");

    xhr.onload = () => {
      if (xhr.status === 200) {
        this.usuarios = JSON.parse(xhr.responseText);
        console.log("Datos cargados:", this.usuarios);
      }
    };

    xhr.send();
  }

  limpiar() {
    const cont = document.getElementById("resultado");
    cont.innerHTML = "";
    return cont;
  }

  validarInput(nombre) {
    if (!nombre || nombre.trim() === "") {
      alert("Debes ingresar un nombre válido");
      return false;
    }
    return true;
  }

  buscar(nombre) {
    return this.usuarios.find(u =>
      u.name.toLowerCase().includes(nombre.toLowerCase())
    );
  }

  listarNombres() {
    const cont = this.limpiar();

    this.usuarios.forEach(u => {
      console.log(u.name);
      cont.innerHTML += `<p>${u.name}</p>`;
    });
  }

  buscarUsuario() {
    const nombre = prompt("Ingrese nombre:");

    if (!this.validarInput(nombre)) return;

    const cont = this.limpiar();
    const user = this.buscar(nombre);

    if (user) {
      console.log(user);

      cont.innerHTML = `
        <h2>${user.name}</h2>
        <p><strong>Username:</strong> ${user.username}</p>
        <p><strong>Email:</strong> ${user.email}</p>
      `;
    } else {
      console.log("Usuario no encontrado");
      cont.innerHTML = "<p>Usuario no encontrado</p>";
    }
  }

  mostrarDireccion() {
    const nombre = prompt("Ingrese nombre:");

    if (!this.validarInput(nombre)) return;

    const cont = this.limpiar();
    const u = this.buscar(nombre);

    if (u) {
      console.log(u.address);

      cont.innerHTML = `
        <h2>Dirección de ${u.name}</h2>
        <p>${u.address.street}</p>
        <p>${u.address.suite}</p>
        <p>${u.address.city}</p>
        <p>${u.address.zipcode}</p>
      `;
    } else {
      cont.innerHTML = "<p>Usuario no encontrado</p>";
    }
  }

  infoAvanzada() {
    const nombre = prompt("Ingrese nombre:");

    if (!this.validarInput(nombre)) return;

    const cont = this.limpiar();
    const u = this.buscar(nombre);

    if (u) {
      console.log("Teléfono:", u.phone);
      console.log("Web:", u.website);
      console.log("Empresa:", u.company);

      cont.innerHTML = `
        <h2>Info avanzada</h2>
        <p><strong>Teléfono:</strong> ${u.phone}</p>
        <p><strong>Web:</strong> ${u.website}</p>
        <p><strong>Empresa:</strong> ${u.company.name}</p>
        <p><strong>Frase:</strong> ${u.company.catchPhrase}</p>
      `;
    } else {
      cont.innerHTML = "<p>Usuario no encontrado</p>";
    }
  }

  listarEmpresas() {
    const cont = this.limpiar();

    this.usuarios.forEach(u => {
      console.log(`${u.company.name} - ${u.company.catchPhrase}`);

      cont.innerHTML += `
        <p><strong>${u.company.name}</strong> - ${u.company.catchPhrase}</p>
      `;
    });
  }

  ordenarUsuarios() {
    const cont = this.limpiar();

    const ordenados = [...this.usuarios].sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    ordenados.forEach(u => {
      console.log(u.name);
      cont.innerHTML += `<p>${u.name}</p>`;
    });
  }
}


const app = new UsuariosAPI();