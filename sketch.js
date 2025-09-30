let currentColor; 
// A variable to store the current color

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(220);
  currentColor = color(0);
  // Initialize with black
}

function draw() {
  if (mouseIsPressed) {
    fill(currentColor);
    noStroke(); 
    // Remove the outline
    ellipse(mouseX, mouseY, 20, 20);
  }
}

function keyPressed() {
  if (key === 'r') {
    currentColor = color(255, 0, 0); 
    // Red
  } else if (key === 'g') {
    currentColor = color(0, 255, 0); 
    // Green
  } else if (key === 'b') {
    currentColor = color(0, 0, 255); 
    // Blue
  }
  // If the 'c' key is pressed, clear the canvas
  if (key === 'c') { 
    background(220); 
  }
}

  
