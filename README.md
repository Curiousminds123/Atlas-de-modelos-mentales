# Atlas de modelos mentales

79 marcos de pensamiento para decidir mejor, con esquemas dibujados a mano y animados, explicación de qué es cada modelo, cuándo usarlo y ejercicios prácticos para el aula.

## Ver en línea

Si activas GitHub Pages (Settings → Pages → *Deploy from a branch* → `main` / raíz), el atlas quedará publicado en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

## Archivos

| Archivo | Qué contiene |
|---|---|
| `index.html` | La página |
| `estilos.css` | Diseño, colores y animaciones |
| `modelos.js` | Los datos: categorías, modelos, textos y ejercicios |
| `app.js` | Dibuja los esquemas y ajusta y centra los textos dentro de cada forma |
| `*.woff2` | Tipografías (Bricolage Grotesque, DM Sans y Caveat, licencia SIL OFL) |

## Añadir o editar un modelo

Abre `modelos.js` y añade una línea a la lista `M`:

```js
['edu','Nombre del modelo','flo',['Paso 1','Paso|2','Paso 3'],'Qué es…','Cuándo usarlo…',0,'Ejercicio práctico…'],
```

- **Categorías:** `mente`, `ses`, `ind`, `eq`, `org`, `soc`, `dec`, `com`, `gest`, `edu`.
- **Plantillas:** `flo` (flujo), `cyc` (ciclo), `mat` (matriz 2×2), `pyr` (pirámide), `ven` (Venn), `con` (círculos), `cur` (curva), `bar` (barras), `sun` (sol).
- `|` hace un salto de línea. El tamaño de la letra se ajusta solo para que el texto quepa centrado en su forma.

## Licencia

Materiales creados por **Ana H. Iranzo**. Textos y dibujos bajo licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Los modelos mentales pertenecen a sus respectivos autores.
