# Adobe After Effects Recreations Guide

Welcome to the Motion Graphics Developer Guide! This manual explains exactly how you can recreate the pure code-based mathematical effects from this portfolio inside **Adobe After Effects**.

Whether you use native effects or industry-standard plugins, these step-by-step methods will bridge the gap between HTML5 Canvas coding and professional composition.

---

## 1. Using the Custom Script (`Cybernetic_Terrain_Generator.jsx`)

I have provided a custom ExtendScript (`.jsx`) that instantly uses math to build the Cybernetic Terrain animation in 3D right on your timeline. 

### How to use it:
1. Open Adobe After Effects.
2. Go to **File > Scripts > Run Script File...**
3. Locate and select the `Cybernetic_Terrain_Generator.jsx` file from this folder.
4. The script will automatically generate a new Composition, a 3D Camera, a Controller Null, and a beautifully arranged 3D matrix of shape layers animated with Math/Expressions.
5. Select the **"Terrain Controls"** layer and open the **Effect Controls Panel** to play with the completely procedural *Wave Amplitude* and *Wave Speed* sliders!

---

## 2. Recreating "Hovering Particles" & "Particle Text"

The particle reactions built in this portfolio can be precisely cloned using **CC Particle Systems II** (Native) or **Trapcode Form** (Plugin). 

### Method A: With Trapcode Form (Recommended for Text)
If you want the physics-based "Particle Text" effect where text dissolves into or repels tiny glowing spheres:
1. Create a **Text Layer** (e.g., "KALESHWAR PANDEY").
2. Pre-compose it (`Ctrl/Cmd + Shift + C`) and hide the precomp.
3. Create a new Solid and apply **Trapcode Form**.
4. In the Form settings, go to **Base Form** > **Layer Maps** > **Color and Alpha** and select your Text Precomp.
5. Set the *Particles in X/Y* to very high numbers (e.g., 200x200). 
6. Go to **Spherical Field** (under Disperse/Twist), animate the Sphere position so it passes through the text. The particles will react mathematically just like the mouse-repel code in our Canvas app!

### Method B: With CC Particle World (Native AE)
1. Create a Solid and apply **Simulation > CC Particle World**.
2. Change Particle Type to **Faded Sphere** or **Lens Convex**.
3. Set Gravity to `0`. 
4. Tie the *Producer Position* to a Null object using an Expression (Alt-click the stopwatch) and add a Wiggle `wiggle(2, 500)` to scatter them randomly.

---

## 3. Recreating the "3D Grid" & "Neon Mesh"

While the provided `.jsx` script automates this natively using Shape Layers, you can achieve mind-blowing Cybernetic / Tron aesthetics using plugins.

### Using Rowbyte Plexus:
1. Create a Solid and apply **Plexus**.
2. Add a **Geometry > Primitives** node and set it to a Grid/Plane.
3. Add a **Lines** node and a **Points** node. 
4. Add an **Effector > Noise** node. 
5. Increase the Noise Amplitude and tie the Noise Evolution to time with an expression: `time * 150`. 
6. Add Deep Glow or natively apply the **Glow** effect (Threshold 50%, Radius 40px) to simulate the HTML5 canvas `shadowBlur` compositing trick.

---

## Integrating Web Animations via Video Capture
Remember, if you ever design an effect in pure code that feels impossible to quickly rig in AE:
1. Use a screen recorder or animation capture tool to export the Canvas animation as an `mp4` on a black background.
2. Import the video into After Effects.
3. Set the Blending Mode to **Screen** or **Add** inside your composition. You've instantly integrated code-generated math-art into your standard VFX workflow!
