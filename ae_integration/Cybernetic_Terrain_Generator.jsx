// Cybernetic Terrain Generator for Adobe After Effects
// Written by Antigravity AI
// Run this script in After Effects by choosing File > Scripts > Run Script File...

app.beginUndoGroup("Generate Cybernetic Terrain");

try {
    // 1. Create Composition
    var compName = "Cybernetic Terrain - Generated";
    var compWidth = 1920;
    var compHeight = 1080;
    var compPixelAspect = 1.0;
    var compDuration = 10.0;
    var compFPS = 30.0;

    var myComp = app.project.items.addComp(compName, compWidth, compHeight, compPixelAspect, compDuration, compFPS);
    myComp.openInViewer();

    // 2. Add Camera & Controller
    var myCamera = myComp.layers.addCamera("Main Camera", [compWidth / 2, compHeight / 2]);
    myCamera.property("Position").setValue([compWidth / 2, compHeight / 2 - 600, -1200]);
    myCamera.property("X Rotation").setValue(65);

    var controller = myComp.layers.addNull(compDuration);
    controller.name = "Terrain Controls";
    var ampEffect = controller.property("Effects").addProperty("ADBE Slider Control");
    ampEffect.name = "Wave Amplitude";
    ampEffect.property("Slider").setValue(350);

    var speedEffect = controller.property("Effects").addProperty("ADBE Slider Control");
    speedEffect.name = "Wave Speed";
    speedEffect.property("Slider").setValue(0.5);

    // 3. Generate 3D Grid of Nodes
    var rows = 20;
    var cols = 20;
    var spacing = 120;
    var offsetX = compWidth / 2 - ((cols - 1) * spacing) / 2;
    var offsetY = compHeight / 2 - ((rows - 1) * spacing) / 2;

    for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
            var shapeLayer = myComp.layers.addShape();
            shapeLayer.name = "Node[" + r + "," + c + "]";
            shapeLayer.threeDLayer = true;

            // Add Circle
            var shapeGroup = shapeLayer.property("Contents").addProperty("ADBE Vector Group");
            var ellipse = shapeGroup.property("Contents").addProperty("ADBE Vector Shape - Ellipse");
            ellipse.property("Size").setValue([15, 15]);

            // Add Fill (Neon Cyan)
            var fill = shapeGroup.property("Contents").addProperty("ADBE Vector Graphic - Fill");
            fill.property("Color").setValue([0, 0.8, 1]); // R, G, B (0.0 - 1.0)

            var startX = offsetX + c * spacing;
            var startY = offsetY + r * spacing;
            shapeLayer.property("Position").setValue([startX, startY, 0]);

            // Add Z-Elevation Expression using Noise
            var expr = "var ctrl = thisComp.layer('Terrain Controls');\n" +
                "var freq = ctrl.effect('Wave Speed')('Slider');\n" +
                "var amp = ctrl.effect('Wave Amplitude')('Slider');\n" +
                "var x = transform.position[0];\n" +
                "var y = transform.position[1];\n" +
                "var z = noise([x*0.003, y*0.003, time*freq]) * amp;\n" +
                "[value[0], value[1], value[2] + z];";

            shapeLayer.property("Position").expression = expr;

            // Auto-orient towards camera to keep circles perfect
            shapeLayer.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        }
    }

    alert("Cybernetic Terrain successfully generated! \n\nCheck the 'Terrain Controls' Null object to adjust the Wave Amplitude and Speed.");
} catch (err) {
    alert("Error generating terrain: " + err.message);
}

app.endUndoGroup();
