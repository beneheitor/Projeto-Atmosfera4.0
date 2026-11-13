const xValues = ["ar","sujo"];
const yValues = [50,50 ];
const barColors = ["red", "green"];
var tipo;
var idColeta;
let meuGrafico = null
function menuExpandido(coleta){
  
  switch(coleta){
    case 'Umidade':
      idColeta = "Umidade"
      tipo = 'bar'
      break;
      case 'Pressao':
        idColeta = "Pressao"
        tipo = 'pie'
      break;
      case 'Altitude':
        idColeta = "Altitude"
        tipo = 'doughnut'
      break;
      case 'Velocidade_Vento':
        idColeta = "Velocidade_Vento"
        tipo = 'line'
      break;
      case 'Direção_Vento':
        idColeta = "Direção_vento"
        tipo = 'bar'
      break;
      case 'Intensidade_Wifi':
          idColeta = "Intesidade_wifi"
          tipo = 'bar'
      break;
  }
  
    const menu = document.createElement('div');
    menu.className ="menu"
    const main = document.getElementsByTagName('main')[0];
    main.append(menu);
  const menus =  document.querySelectorAll('.menu');
  
      if(menus.length > 1){
        menus[menus.length - 1].remove();
        
      }  
      menus.forEach((element) =>   element.innerHTML = `
    <div id="luzMenu"></div>
    <canvas id="${idColeta}" class="graficosJs"></canvas>
  `);
    menu.animate([
 
  { transform: 'translateX(-200px)', opacity: 0 },
 
  { transform: 'translateX(0px)', opacity: 1 }
], {
  
  duration: 800,       
  easing: 'ease-out',  
  fill: 'forwards'    
});
  const luzMenu = document.createElement('div');
  luzMenu.id = "luzMenu"
  
  menus.forEach((element) => element.animate([
    { transform: 'translateX(-200px)', opacity: 0 },
 
  { transform: 'translateX(0px)', opacity: 1 }
  ],{
    duration: 800,
    easing: 'ease-out',
    fill: 'forwards'
  }));
  const grafico = document.createElement('canvas');
  grafico.className = "graficosJs"
  console.log(idColeta)
  console.log(tipo)
   grafico.id = idColeta
   menus.forEach((element) => element.appendChild(luzMenu));
   menus.forEach((element) => element.appendChild(grafico));
   
  meuGrafico =  new Chart(idColeta, {
  type: tipo,
  data: {
    labels: xValues,
    datasets: [{
      backgroundColor: barColors,
      data: yValues
    }]
  },
  options: {
    legend: {display: false},
    title: {
      display: true,
      text: "Produção de vinho 2018"
    }
  }
  
});
}
    
new Chart("graficoLum", {
  type: "bar",
  data: {
    labels: xValues,
    datasets: [{
      backgroundColor: barColors,
      data: yValues
    }]
  },
  options: {
    legend: {display: false},
    title: {
      display: true,
      text: "Produção de vinho 2018"
    }
  }
  
});


new Chart("graficoAR", {
  type: "doughnut",
  data: {
    labels: xValues,
    datasets: [{
      backgroundColor: barColors,
      data: yValues,
     
    }]
  },
  options: {
    radio: 70,
    title: {
      display: true,
      maintainAspectRatio: false,
      responsive: true,
      text: ""
    }
  }
});

