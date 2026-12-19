/* Simple PDF viewer using PDF.js */
(function(){
  const pdfUrl = "assets/menu.pdf";
  const pagesEl = document.getElementById("pages");
  const zoomInBtn = document.getElementById("zoomIn");
  const zoomOutBtn = document.getElementById("zoomOut");

  let pdfDoc = null;
  let scale = 1.1; // default zoom
  const minScale = .6;
  const maxScale = 2.0;

  function renderPage(num){
    pdfDoc.getPage(num).then(function(page){
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      canvas.className = "page";
      const context = canvas.getContext("2d");
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      pagesEl.appendChild(canvas);

      const renderContext = { canvasContext: context, viewport };
      page.render(renderContext);
    });
  }

  function renderAll(){
    pagesEl.innerHTML = "";
    if(!pdfDoc) return;
    for(let num = 1; num <= pdfDoc.numPages; num++){
      renderPage(num);
    }
  }

  function setWorker(){
    if(window.pdfjsLib){
      pdfjsLib.GlobalWorkerOptions.workerSrc = window.PDF_WORKER_CDN || "";
    }
  }

  function load(){
    setWorker();
    pdfjsLib.getDocument(pdfUrl).promise.then(function(pdf){
      pdfDoc = pdf;
      renderAll();
    }).catch(function(err){
      pagesEl.innerHTML = "<p style='color:#eee'>Failed to load menu. <a href='assets/menu.pdf'>Open the PDF</a>.</p>";
      console.error(err);
    });
  }

  zoomInBtn.addEventListener("click", function(){
    scale = Math.min(maxScale, scale + .1);
    renderAll();
  });

  zoomOutBtn.addEventListener("click", function(){
    scale = Math.max(minScale, scale - .1);
    renderAll();
  });

  window.addEventListener("load", load);
})();
