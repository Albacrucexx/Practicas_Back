// EJERCICIO 1
function factorialRecursivo(n: number): number {
  if (n < 0) {
    throw new Error("El número debería de ser mayor o igual a 0");
  }

  if (n === 0 || n === 1) {
    return 1;
  }

  return n * factorialRecursivo(n - 1);
}

const numero = 5;
const resultado = factorialRecursivo(numero);
console.log(`El factorial de ${numero} es: ${resultado}`);


// EJERCICIO 2
interface Pelicula {
  id: number;
  title: string;
  genre_ids: number[];
}

function agruparPeliculasPorGenero(peliculas: Pelicula[]): { [key: number]: string[] } {
  const resultado: { [key: number]: string[] } = {};

  for (const peli of peliculas) {
    for (const genero of peli.genre_ids) {
      if (!resultado[genero]) {
        resultado[genero] = [];
      }
      resultado[genero].push(peli.title);
    }
  }

  return resultado;
}

const peliculasDePrueba = [
  { id: 1, title: "Película A", genre_ids: [28, 35] },
  { id: 2, title: "Película B", genre_ids: [10749] },
  { id: 3, title: "Película C", genre_ids: [28] }
];

const peliculasAgrupadas = agruparPeliculasPorGenero(peliculasDePrueba);
console.log(peliculasAgrupadas);


// EJERCICIO 3
async function obtenerTitulosDePosts(): Promise<string[]> {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}: ${respuesta.statusText}`);
    }

    const posts = await respuesta.json();
    const titulos = posts.map((post: any) => post.title);
    return titulos;

  } catch (error) {
    console.error("Error al obtener los posts:", error);
    throw error;
  }
}

// Ejemplo de uso:
obtenerTitulosDePosts()
  .then(titulos => {
    console.log(`Títulos de los posts: ${titulos}`);
  })
  .catch(error => {
    console.error(`Error al obtener los títulos: ${error}`);
  });

// Ejemplo con async/await (opcional)
async function ejecutarObtenerTitulos() {
  try {
    const titulos = await obtenerTitulosDePosts();
    console.log(`Títulos de los posts (con async/await): ${titulos}`);
  } catch (error) {
    console.error(`Error al obtener los títulos (con async/await): ${error}`);
  }
}

ejecutarObtenerTitulos();
