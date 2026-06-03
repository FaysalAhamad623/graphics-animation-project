# 🏢 Building and Playground (Three.js / React Three Fiber)

A 3D interactive Building and Playground scene developed using **Three.js**, **React Three Fiber**, and **Vite**.

## Features

* 🏠 3D Building Model
* 🛝 Playground Environment
* 🎠 Swing Animation
* ⚖️ Seesaw Animation
* 💡 Rotating Point Light
* 🎨 Custom Shader Ground
* 🧱 Texture Mapping (Brick/Wood)
* 🖱️ Mouse Interaction (Texture Switching)
* ⌨️ Keyboard Interaction (WASD Navigation)
* 🎥 Perspective Camera
* 🌳 Trees and Environment Objects
* ☀️ Sun Object

---

## Technologies Used

* React.js
* Three.js
* React Three Fiber
* Drei
* JavaScript
* Vite

---

## Installation

Clone the repository:

```bash
git clone <https://github.com/FaysalAhamad623/graphics-animation-project>
```

Move to the project directory:

```bash
cd building-playground
```

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## Controls

### Keyboard

| Key | Action        |
| --- | ------------- |
| W   | Move Forward  |
| S   | Move Backward |
| A   | Move Left     |
| D   | Move Right    |

### Mouse

* Left Click + Drag → Rotate Scene
* Scroll Wheel → Zoom In/Out
* Click Building → Change Texture

---

## Project Requirements Implemented

* Custom Shader
* Lighting
* Perspective Projection
* Texture Mapping
* Animation
* Mouse Interaction
* Keyboard Interaction

---

## Project Structure

```text
src/
 ├── components/
 │   ├── Building.jsx
 │   ├── Playground.jsx
 │   ├── RotatingLight.jsx
 │   ├── ShaderGround.jsx
 │   ├── KeyboardControls.jsx
 │   └── Sun.jsx
 │
 ├── App.jsx
 └── main.jsx

public/
 └── textures/
      ├── brick.jpg
      ├── wood.jpg
      └── grass.jpg
```

---




