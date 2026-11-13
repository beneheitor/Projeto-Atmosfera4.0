const xValues = ["ar","sujo",];
const yValues = [50,50,];
const barColors = ["red", "green"];

var tipo;
var idColeta;
let meuGrafico = null



function menuExpandido(coleta){
  
  switch(coleta){
    case 1:
     idColeta = "Umidade"
      tipo = ' bar'
      break;
      case 2:
        idColeta = "Pressao"
        tipo = 'pie'
      break;
      case 3:
        idColeta = "Altitude"
        tipo = 'doughnut'
      break;
      case 4:
        idColeta = "Velocidade_Vento"
        tipo = 'line'
      break;
      case 5:
        idColeta = "Direção_vento"
        tipo = 'bar'
      break;
      case 6:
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
  const fechar = document.createElement("div");
  fechar.id = "fechar"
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
     menus.forEach((element) => element.appendChild(fechar));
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
 fechar.addEventListener('click', function() {
   menus[0].remove();
 })
}
    
new Chart("graficoLum", {
  type: "bar",
  data: {
    labels: xValues,
    datasets: [{
      backgroundColor: barColors,
      data: yValues,
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false ,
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



/*function mudarCor(botao){
 
   switch(botao)
   {
    case 1:
      
root.style.setProperty("--corTemp1", "rgb(250, 192, 144)");
root.style.setProperty("--corTemp2", "rgb(252, 165, 108)");
root.style.setProperty("--corTemp3", "rgb(250, 116, 59)");
root.style.setProperty("--corTemp4", "rgb(248, 91, 24)");
temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
temperatura.style.boxShadow = " 0px 0px 694px 8px rgba(255, 153, 1, 0.801)"
locais.forEach((element) => element.style.background = "#ffb880");

    break;
    case 2:

root.style.setProperty("--corTemp1", "hsl(187, 49%, 83%)");
root.style.setProperty("--corTemp2", "hsl(188.3, 58.8%, 68.6%)");
root.style.setProperty("--corTemp3", "hsl(204.8, 66.1%, 64.1%)");
root.style.setProperty("--corTemp4", "hsl(212.3, 76.3%, 46.3%)");
temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
temperatura.style.boxShadow = " 0px 0px 694px 8px hsl(187, 49%, 83%)"
locais.forEach((element) => element.style.background = "#65c3ee");
      break;
    case 3:
      root.style.setProperty("--corTemp1", "hsl(229, 97%, 74%)");
      root.style.setProperty("--corTemp2", "hsl(229, 63%, 61%)"); 
        root.style.setProperty("--corTemp3", "hsl(228, 61%, 40%)");
         root.style.setProperty("--corTemp4", "hsl(229, 75%, 22%)");
         temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
         temperatura.style.boxShadow = " 0px 0px 694px 8px hsl(229, 97%, 74%)"
        locais.forEach((element) => element.style.background = "#3153ee");
    break;
    case 4:
     root.style.setProperty("--corTemp1", "hsl(244, 83%, 36%)");
        root.style.setProperty("--corTemp2", "hsl(244, 83%, 36%)"); 
         root.style.setProperty("--corTemp3", "hsl(244, 75%, 25%)"); 
         root.style.setProperty("--corTemp4", "hsl(244, 89%, 17%)");   
         temperatura.style.transition = "--corTemp1 0.8s ease, --corTemp2 0.8s ease, --corTemp3 0.8s ease, --corTemp4 0.8s ease";
         temperatura.style.boxShadow = " 0px 0px 694px 8px hsl(244, 83%, 36%)"
         locais.forEach((element) => element.style.background = "#1a10a7");
    break;
    
   }
}
*/
