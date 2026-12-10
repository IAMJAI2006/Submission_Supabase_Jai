import {initializeCloud} from './supabase-cloud.js?v=1';
await initializeCloud();
import('./game.js?v=22').catch(error=>{
 console.error('Spark Finder could not start:',error);
 const loading=document.getElementById('loading');
 if(loading)loading.innerHTML='<strong>Spark Finder could not start. Refresh the page to try again.</strong>';
});
