    btnM = document.getElementById("btnm")
    btnE = document.getElementById("escol")
    esq = document.getElementById("btne")
    tela = document.getElementById("tela")
    let pasta = null;
    const btnArquivos = document.getElementById('btnArquivos');
    const audio = new Audio();
    btnp = document.getElementById('btnp');
    const status = document.getElementById('status');

    tela.style.visibility = "hidden";
    tela.disabel = true;

    function janela(){
        if(tela.disable = true){
        btnM.disable = true;
        tela.style.visibility = "visible";
        tela.disabel = false;
        }
    }
    function sair(){
        btnM.disable = false;
        tela.style.visibility = "hidden";
        tela.disabel = true;
    }
btnp.disabled = true;

// ---------- Escolher pasta ----------
btnE.addEventListener('click', async () => {
  try {
    pasta = await window.showDirectoryPicker({ mode: 'read' });
    btnp.disabled = false;
  } catch (e) {
    if (e.name !== 'AbortError') console.error(e); // AbortError = cancelou
  }
});

// ---------- Tocar / pausar ----------
btnp.addEventListener('click', async () => {
  try {
    // Pausar, se estiver tocando
    if (!audio.paused) {
      audio.pause();
      return;
    }

    // Continuar, se estava pausada no meio
    if (audio.src && audio.currentTime > 0 && !audio.ended) {
      await audio.play();
      return;
    }

    // Procura a primeira música da pasta já escolhida
    let musica = null;
    for await (const entrada of pasta.values()) {
      if (entrada.kind === 'file' && /\.(mp3|wav|ogg|m4a|flac)$/i.test(entrada.name)) {
        musica = entrada;
        break;
      }
    }
    const arquivo = await musica.getFile();
    audio.src = URL.createObjectURL(arquivo);
    await audio.play();
  } catch (e) {
    console.error(e);
  }
});

esq.addEventListener('click', () => {  //faz esquecer a pasta
    pasta = null;                
  audio.pause();                
  if (audio.src) {
    URL.revokeObjectURL(audio.src);
    audio.removeAttribute('src');
    audio.load();             
  }
  btnp.disabled = true;  
});