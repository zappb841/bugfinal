let imgsource = "beetle.jpeg"; let img;
let edge = 400; let size = 3;
let p = []; let res = 3;

let fonte; let points = []; let points1 = []; let sf = 0.25; let st = 0; 
let points2 = []; let points3 = [];

function preload(){
  img = loadImage(imgsource);
  fonte = loadFont("Lobster-Regular.ttf");
}

function setup() {
  createCanvas(edge, edge);
  img.resize(edge,edge);
  spawnP();
}

function draw() {
  background(220);
  
  p.forEach((particle) => {
    particle.display(); 
  })
  
  points = fonte.textToPoints("do  they", 20,80,90, {
                              sampleFactor:sf,
                              simplifyThreshold: st
                              }); 
  for (let i=0; i<points.length; i++){
    fill(191, 182, 169)
    circle(points[i].x,points[i].y,5);
  }
  
  points1 = fonte.textToPoints("do  they", 20,80,90, {
                              sampleFactor:sf,
                              simplifyThreshold: st
                              }); 
  for (let i=0; i<points.length; i++){
    fill(255,50,0)
    circle(points1[i].x,points1[i].y,3);
  }
  
  points2 = fonte.textToPoints("bug   you?", 20,370,90, {
                              sampleFactor:sf,
                              simplifyThreshold: st
                              }); 
  for (let i=0; i<points2.length; i++){
    fill(191, 182, 169)
    circle(points2[i].x,points2[i].y,5);
  }
  
  points3 = fonte.textToPoints("bug   you?", 20,370,90, {
                              sampleFactor:sf,
                              simplifyThreshold: st
                              }); 
  for (let i=0; i<points3.length; i++){
    fill(255,50,0)
    circle(points3[i].x,points3[i].y,3);
  }
  
  rect(15,380,85,3,100);
  rect(145,380,20,3,100);
  
  
  push();
  strokeWeight(3);
  stroke(5);
  noFill();
  circle(mouseX,mouseY,95);
  strokeWeight(10);
  pop();
  
  push();   
  blendMode(DIFFERENCE);
  fill(200,100,100);
  let d = dist(mouseX,mouseY,200,200);
  let circlesize = map(d,0,200,20,100);
  circle(mouseX,mouseY,90);
  pop();
  
}

function spawnP(){
  for (let i = 5; i<edge; i+=res){
    for (let j = 5; j<edge; j+=res){
      const cor = img.get(i,j);
      p.push(new Particle(i,j,cor));
    }
  }
}

class Particle{
  constructor(x,y,color){
    this.x = x;
    this.y = y;
    this.color = color;
  }
  display(){
    noStroke();
    fill(this.color);
    circle(this.x,this.y,size);
  }
}