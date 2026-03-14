import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

let npcEnabled = true;
let gameMode = 'FFA'; 
let score = 0, redScore = 0, blueScore = 0;

const menu = document.createElement('div');
menu.style = "position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); background:rgba(0,0,0,0.9); color:#0f0; padding:30px; border:3px solid #0f0; font-family:monospace; text-align:center; z-index:100; min-width:300px;";
menu.innerHTML = `
    <h1 style="text-shadow: 0 0 10px #0f0;">TEAMERSHOOTER</h1>
    <button id="btnFFA" style="padding:10px; margin:5px; cursor:pointer;">FREE FOR ALL</button>
    <button id="btnTDM" style="padding:10px; margin:5px; cursor:pointer;">TEAM DEATHMATCH</button><br><br>
    <button id="btnNPC" style="padding:10px; cursor:pointer;">NPCs: ON</button><br><br>
    <p style="color:#fff;">CLICK TO RESUME</p>
`;
document.body.appendChild(menu);

const scoreboard = document.createElement('div');
scoreboard.style = "position:absolute; top:20px; left:20px; color:#0f0; font-family:monospace; font-size:24px; z-index:90; text-shadow: 2px 2px #000;";
document.body.appendChild(scoreboard);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1.5);
scene.add(light);

const controls = new PointerLockControls(camera, document.body);
controls.addEventListener('lock', () => menu.style.display = 'none