const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const crearTarea = (titulo, descripcion = "", estado = "Pendiente", dificultad = "Fácil", vencimiento = null, creacion = new Date(), ultimaEdicion = new Date()) => {
  return Object.freeze({
    titulo,
    descripcion,
    estado,
    dificultad,
    vencimiento,
    creacion,
    ultimaEdicion
  });
};

const agregarTarea = (lista, tarea) => Object.freeze([...lista, tarea]);

const filtrarTareas = (lista, tipo, valor) => {
  return Object.freeze(
    lista.filter(t =>
      tipo === "titulo"
        ? t.titulo.toLowerCase().includes(valor.toLowerCase())
        : t.estado.toLowerCase() === valor.toLowerCase()
    )
  );
};

const ordenarTareas = (lista, campo) => {
  return Object.freeze(
    [...lista].sort((a, b) => (a[campo] > b[campo] ? 1 : -1))
  );
};

const editarTarea = (lista, titulo, cambios) => {
  return Object.freeze(
    lista.map(t =>
      t.titulo === titulo
        ? Object.freeze({ ...t, ...cambios, ultimaEdicion: new Date() })
        : t
    )
  );
};

const mostrarDificultad = (d) => {
  const dic = { "Fácil": "⭐", "Medio": "⭐⭐", "Difícil": "⭐⭐⭐" };
  return dic[d] || "";
};

let tareas = Object.freeze([
  crearTarea("Aprender HTML", "Primer paso para hacer webs", "Pendiente", "Fácil"),
  crearTarea("Aprender CSS", "Diseñar con estilo", "En curso", "Medio"),
  crearTarea("Aprender JavaScript", "Dar vida a la web", "Terminada", "Difícil")
]);

const menu = () => {
  console.log("\n==== LISTA DE TAREAS ====");
  console.log("[1] Ver todas");
  console.log("[2] Filtrar");
  console.log("[3] Agregar");
  console.log("[4] Editar");
  console.log("[0] Salir\n");
};

const listar = (lista) => {
  if (lista.length === 0) {
    console.log("\n(No hay tareas)\n");
    return;
  }
  console.log("\nTareas:");
  lista.forEach((t, i) => {
    console.log(`[${i + 1}] ${t.titulo} - ${t.estado} ${mostrarDificultad(t.dificultad)}`);
  });
};

const loop = () => {
  menu();
  rl.question("> ", (op) => {
    switch (op) {
      case "1":
        listar(tareas);
        loop();
        break;

      case "2":
        rl.question("Filtrar por (titulo/estado): ", (tipo) => {
          rl.question("Valor: ", (valor) => {
            const res = filtrarTareas(tareas, tipo, valor);
            listar(res);
            loop();
          });
        });
        break;

      case "3":
        rl.question("Título: ", (tit) => {
          rl.question("Descripción: ", (desc) => {
            const nueva = crearTarea(tit, desc);
            tareas = agregarTarea(tareas, nueva);
            console.log("\nTarea agregada!");
            loop();
          });
        });
        break;

      case "4":
        rl.question("Título de la tarea a editar: ", (tit) => {
          rl.question("Nuevo estado: ", (nuevoEstado) => {
            tareas = editarTarea(tareas, tit, { estado: nuevoEstado });
            console.log("\nTarea actualizada!");
            loop();
          });
        });
        break;

      case "0":
        console.log("Adiós!");
        rl.close();
        break;

      default:
        console.log("Opción inválida.");
        loop();
    }
  });
};

loop();
