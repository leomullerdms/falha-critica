// Ponte mínima entre a página e o app de PC: só o login com Google pelo navegador do sistema.
const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('fcDesktop',{
 login:()=>ipcRenderer.invoke('fc-login'),
 cancelarLogin:()=>ipcRenderer.invoke('fc-login-cancelar')
});
