/* Full-bleed continuous scroll menu (skips first page) */
/* Works from file:// by disabling PDF worker in that context. */
(function(){
  const pdfUrl = "assets/menu.pdf";
  const container = document.getElementById("menu");
  const START_PAGE = 2;      // <-- Skip the 1st page (cover)
  const DPR = Math.max(window.devicePixelRatio || 1, 1);

  function setWorker(){
    if(!window.pdfjsLib) return;
    const isFile = location.protocol === "file:";
    if(isFile){
      pdfjsLib.disableWorker = true;
    }else{
      pdfjsLib.GlobalWorkerOptions.workerSrc = window.PDF_WORKER_CDN || "";
    }
  }

  function renderPage(pdfDoc, num){
    return pdfDoc.getPage(num).then(function(page){
      // Scale page to viewport width (100vw), render at DPR for sharpness
      const vw = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
      const unscaled = page.getViewport({ scale: 1 });
      const scale = vw / unscaled.width;
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.className = "page";
      // Hi-DPI: internal pixel size is scaled by DPR
      canvas.width = Math.floor(viewport.width * DPR);
      canvas.height = Math.floor(viewport.height * DPR);
      canvas.style.width = "100vw";
      canvas.style.height = (viewport.height) + "px";

      const ctx = canvas.getContext("2d");
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      container.appendChild(canvas);
      return page.render({ canvasContext: ctx, viewport }).promise;
    });
  }

  function renderAll(pdfDoc){
    container.innerHTML = "";
    const total = pdfDoc.numPages;
    let n = Math.min(Math.max(START_PAGE,1), total);
    let p = Promise.resolve();
    for(; n<=total; n++){
      p = p.then(()=>renderPage(pdfDoc, n));
    }
    return p;
  }

  function load(){
    setWorker();
    pdfjsLib.getDocument(pdfUrl).promise
      .then(pdfDoc => renderAll(pdfDoc))
      .catch(err => {
        container.innerHTML = "<p style='padding:24px'>Could not load the menu. You can <a href='assets/menu.pdf'>open the PDF here</a>.</p>";
        console.error(err);
      });
  }

  // Re-render on resize (debounced)
  let t=null;
  window.addEventListener("resize", () => { clearTimeout(t); t=setTimeout(load, 180); });

  window.addEventListener("load", load);
})();
