class NotaAlumno {
  // Atributos privados
  #dniAlumno;
  #nota = 0;
  #modulo = 'entornoCliente';

  //Constructor
  constructor(dniAlumno, modulo = 'entornoCliente') {
    this.#dniAlumno = dniAlumno;

    //Array con los modulos Validos
    const modulosValidos = [
      'entornoCliente',
      'entornoServidor',
      'programacion',
    ];
    if (modulosValidos.includes(modulo)) {
      this.#modulo = modulo; // Si el modulo se encuentra dentro de los validos, se establece correctamente
    } else {
      this.#modulo = 'entornoCliente'; // Si no se encuentra dentro de los validos, se establece un modulo por defecto
    }
  }

  // Getter para leer el dni del Alumno
  get dniAlumno() {
    return this.#dniAlumno;
  }

  // Getter para leer la nota
  get nota() {
    return this.#nota;
  }

  //Getter para leer el módulo
  get modulo() {
    return this.#modulo;
  }

  //Funcion para modificar notas teniendo en cuenta unos requisitos
  modificarNota(valor) {
    // Usamos typeof para definir el tipo y !isNaN para que no sea nulo
    if (typeof valor === 'number' && !isNaN(valor)) {
      if (valor > 10) {
        this.#nota = 10;
      } else if (valor < 0) {
        this.#nota = 0;
      } else {
        this.#nota = valor;
      }
    }
  }
}

class Notas {
  // Atributo privado que almacena objetos NotaAlumno
  #listaNotas = [];

  // Funcion que añade una nota a la lista si no existe ya una para ese mismo DNI y módulo.
  agregarNota(notaAlumno) {
    const existe = this.#listaNotas.some(
      //Usamos funcion some() para ver si alguno del array cumple los requisitos
      (n) =>
        n.dniAlumno === notaAlumno.dniAlumno && n.modulo === notaAlumno.modulo,
    );

    if (existe) {
      return false;
    }

    // Si no existe, se añade la nota
    this.#listaNotas.push(notaAlumno);
    return true;
  }

  // Recorre las notas y devuelve un objeto con el conteo de Alumnos por módulo
  obtenerResumenPorTipo() {
    let resumen = { entornoCliente: 0, entornoServidor: 0, programacion: 0 }; //Creamos el objeto definiendo cada modulo con 0
    for (const v of this.#listaNotas) {
      switch (v.modulo) {
        case 'entornoCliente':
          resumen.entornoCliente++;
          break;
        case 'entornoServidor':
          resumen.entornoServidor++;
          break;
        case 'programacion':
          resumen.programacion++;
          break;
      }
    }
    return resumen;
  }

  // filter() devuelve un nuevo array con las NotaAlumno cuya nota sea inferior al valor recibido por parámetro
  obtenerNotasPorDebajo(notaReferencia) {
    return this.#listaNotas.filter((n) => n.nota < notaReferencia);
  }
}

module.exports = { NotaAlumno, Notas };

