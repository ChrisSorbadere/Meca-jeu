// Prépare www/ : l'appli web (servie à la racine par GitHub Pages) recopiée pour l'APK et le paquet de mise à jour.
import {rmSync, mkdirSync, cpSync, existsSync} from 'node:fs';
const FICHIERS=['index.html','sw.js','manifest.json','favicon.ico','version.json','capacitor.js','icons','fonts','sons'];
rmSync('www',{recursive:true,force:true});
mkdirSync('www');
for(const f of FICHIERS){
  if(!existsSync(f))throw new Error('Fichier manquant : '+f);
  cpSync(f,'www/'+f,{recursive:true});
}
console.log('www/ prêt :',FICHIERS.join(', '));
