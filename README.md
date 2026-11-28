# 🎶 Salsa en Vinilo

Landing 3D interactiva donde parejas de bailarines de salsa bailan sobre un **disco de vinilo gigante** que gira lentamente.

---

## 1. Tu carta en una frase

> Mi carta es **salsa**, y quien la abra va a **hacer girar un disco de vinilo, acercarse a una pareja de bailarines con el scroll y cambiar de canción para ver bailar a una nueva pareja sobre el mismo disco**.

---

## 2. Ficha de tu carta

| Campo | Descripción |
|---|---|
| **Género** | Salsa |
| **Qué lo hace reconocible** | Disco de vinilo rojo con detalles oscuros, luz cálida (amarillo, naranja y rojo) y parejas bailando el paso básico de salsa con giros y vueltas. |
| **Historia de la landing** | El usuario recibe una postal sonora y presiona "Entrar". Cae la aguja y aparece un disco de vinilo 3D que gira lento, con una pareja bailando salsa encima. Al cambiar de canción cambian la música, la pareja y el fondo, pero el disco sigue siendo el escenario principal. |
| **Desafío (opcional)** | Sincronizar la velocidad de giro del disco y la animación de los bailarines con el ritmo de la canción. |

### Qué cambia en el proyecto

| Antes | Ahora |
|---|---|
| Parejas bailando en diferentes escenarios. | Parejas bailando sobre un disco de vinilo 3D. |
| La cámara se acerca a los bailarines. | La cámara se acerca al disco y a las parejas. |
| El escenario es el elemento principal. | El disco es el elemento principal y los escenarios funcionan como fondos. |
| Cambio de canción, pareja y escenario. | Se mantiene el mismo cambio, pero las parejas siempre bailan sobre el disco. |

### Cámara y escena

- El elemento principal es un **disco de vinilo 3D** que funciona como escenario.
- Superficie roja con detalles oscuros (surcos y etiqueta central).
- Iluminación cálida inspirada en el amarillo, naranja y rojo de la referencia.
- La cámara muestra el disco desde una **perspectiva ligeramente elevada** para apreciar su forma circular y el movimiento de los bailarines.

---

## 3. Sistema visual

### Paleta de colores

| Color | Hex | Uso |
|---|---|---|
| Rojo vinilo | `#C1121F` | Superficie del disco |
| Negro vino | `#1A0B0B` | Surcos, sombras, fondo oscuro |
| Naranja | `#F77F00` | Luz cálida, acentos |
| Amarillo | `#FCBF49` | Etiqueta central, botones, brillos |
| Crema | `#F5E6CA` | Texto y detalles |

> Origen: tomada de los tonos amarillo, naranja y rojo de la imagen de referencia de la salsa, más negro y crema para contraste y legibilidad.

### Tipografías

| Uso | Familia | Origen |
|---|---|---|
| Títulos | Abril Fatface (o similar serif display) | Google Fonts |
| Texto y botones | DM Sans | Google Fonts |

> Las fuentes se guardarán en `assets/fonts/` para no depender de internet.

---

## 4. Storyboard de 3 cuadros

Las imágenes están en la carpeta [`storyboard/`](storyboard/).

| 1. Postal | 2. "Entrar" | 3. Landing |
|---|---|---|
| ![Postal](storyboard/01-postal.png) | ![Entrar](storyboard/02-entrar.png) | ![Landing](storyboard/03-landing.png) |

1. **Postal:** pantalla inicial con un vinilo visto desde arriba y el botón "Entrar".
2. **"Entrar":** el usuario hace clic, la cámara baja y se inclina y cae la aguja.
3. **Landing:** disco 3D girando con la pareja bailando, selector de canción y zoom con scroll.

---

## 5. Interacción

### Mouse

- **Scroll:** acerca o aleja la cámara para ver mejor a los bailarines.
- **Clic en "Entrar":** pasa de la postal a la landing con la música.
- **Clic en las flechas ◀ ▶:** cambia de canción, pareja y fondo.
- **Arrastrar (opcional):** rota la vista alrededor del disco.

### Teclado

- **Flechas izquierda / derecha:** cambian de canción.
- **Barra espaciadora:** pausa o reanuda la música y el giro del disco.
- **Tecla M:** silencia o activa el sonido.

---

## 6. Lista de assets (tentativa)

### Modelos 3D

| Asset | Fuente tentativa |
|---|---|
| Disco de vinilo (con surcos y etiqueta) | Modelado propio en Blender |
| Parejas de bailarines (3 o más) | Mixamo / Sketchfab (licencia libre) |
| Animaciones de salsa | Mixamo |

### Texturas

- Textura roja del disco con mapa de normales para los surcos.
- Etiqueta central del disco.
- Fondos/escenarios para cada canción.

### Música

- 3 o más canciones de salsa libres de derechos (Free Music Archive, Pixabay, etc.).

### SFX

- Aguja cayendo sobre el disco.
- Clic de botones.
- Transición al cambiar de canción (efecto "scratch").

---

## 7. Estructura del repositorio

```
salsa-vinilo/
├── README.md
├── index.html
├── .gitignore
├── storyboard/
│   ├── 01-postal.png
│   ├── 02-entrar.png
│   └── 03-landing.png
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── models/
    ├── textures/
    ├── fonts/
    └── audio/
        ├── music/
        └── sfx/
```

## Cómo subirlo a GitHub

```bash
cd salsa-vinilo
git init
git add .
git commit -m "Primer commit: estructura y README"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/salsa-vinilo.git
git push -u origin main
```
