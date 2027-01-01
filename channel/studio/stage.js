import {T,V} from './kit.js';import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export const W=1080,Hh=1920;
export const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W*(window.Q||1),Hh*(window.Q||1));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
export const scene=new T.Scene();scene.background=new T.Color('#3a1d12');const pm=new T.PMREMGenerator(R);scene.environment=pm.fromScene(new RoomEnvironment(),.03).texture;scene.environmentIntensity=.42;
export const cam=new T.PerspectiveCamera(32,W/Hh,.05,60);
export const key=new T.SpotLight('#ffe0b0',260,30,.62,.6,2);key.position.set(4.2,8.2,6);key.target.position.set(0,.8,-.5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=5;key.shadow.bias=-.0004;key.shadow.normalBias=.02;key.shadow.camera.near=3;key.shadow.camera.far=22;
export const rim=new T.DirectionalLight('#7fb4ff',.9);rim.position.set(-6,5,-4);export const fill=new T.DirectionalLight('#ff9a5c',.55);fill.position.set(-5,2,6);
scene.add(key,key.target,rim,fill);
