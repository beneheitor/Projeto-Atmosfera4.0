
const barColors = ["--corTemp4", "black"];
let meuGrafico = null;
let xLum = []
let yLum = []

function menuExpandido(coleta,xValues,yValues) {
    let tipo;
    let idColeta;

    switch (coleta) {
        case 1: 
        idColeta = "umidade" , 
         tipo = 'pie'; 
        
         break;

        case 2:
           idColeta = "pressao" , 
          tipo = 'bar';
           break;
        case 3: 
        idColeta = "altitude" ,  
        tipo = 'bar';
        break;
        case 4: 
        idColeta = "velVento" ,
          tipo = 'bar';
           break;
        case 5: 
        idColeta = "dirVento" ,
          tipo = 'bar'; 
          break;
        case 6:
           idColeta = "intenWifi" ,
         tipo = 'bar';
          break;
          case 7:
            idColeta = 'luminosidade'
            tipo = 'bar';
            break;
        default: return;
    }

   const valores = window.graficos?.[idColeta] ?? [];

    const menuAntigo = document.querySelector('.menu');
    if (menuAntigo) {
        menuAntigo.remove();
    }

  
    if (meuGrafico) {
        meuGrafico.destroy();
    }

   
    const menu = document.createElement('div');
    menu.className = "menu";

    const luzMenu = document.createElement('div');
    luzMenu.id = "luzMenu";

    const fechar = document.createElement('div');
    fechar.id = "fechar";

    const grafico = document.createElement('canvas');
    grafico.id = "graficosJs";
    grafico.className = idColeta;

    menu.append(luzMenu, fechar, grafico);

    const main = document.getElementsByTagName('main')[0];
    main.appendChild(menu);


    menu.animate([
        { transform: 'translateX(-200px)', opacity: 0 },
        { transform: 'translateX(0px)', opacity: 1 }
    ], {
        duration: 800,
        easing: 'ease-out',
        fill: 'forwards'
    });

  
    meuGrafico = new Chart(grafico, {
        type: tipo,
        data: {
            labels: valores.map((_, i) => `Leitura ${i + 1}`),
            datasets: [{
                backgroundColor: barColors,
                data: yValues
            }]
        },
        options: {
            plugins: { // Sintaxe atualizada (Chart.js v3+)
                legend: { display: false },
                title: {
                    display: true,
                    text: "Produção de vinho 2018"
                }
            }
        }
    });

  
    fechar.addEventListener('click', function () {
        if (meuGrafico) {
            meuGrafico.destroy();
            meuGrafico = null;
        }
        menu.remove();
    });
} 

 const canvasLum = document.querySelector("canvas.luminosidade");
const graficoLum = canvasLum
  ? new Chart(canvasLum, {
      type: "bar",
      data: {
        labels: xLum,
        datasets: [
          {
            backgroundColor: barColors,
            data: yLum
          }
        ]
      },
      options: {
        plugins: {
          legend: { display: false },
          title: {
            display: true,
            text: "Luminosidade"
          }
        }
      }
    })
  : null;






