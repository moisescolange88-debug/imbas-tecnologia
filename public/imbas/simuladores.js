
"use strict";
// São cenários locais com regras ilustrativas. Não consultam serviços externos.
const Simuladores=(()=>{
  const cash=n=>'R$ '+n.toLocaleString('pt-BR',{minimumFractionDigits:Number.isInteger(n)?0:2, maximumFractionDigits:2});
  const days=n=>n===1?'1 dia':n+' dias';
  const degrees=n=>n+' °C';
  const time=n=>Math.floor(n/60)+'h'+String(n%60).padStart(2,'0');
  const slider=(label,min,max,step,start,fmt)=>({label,min,max,step,start,fmt});
  const options=(label,items,start=0)=>({label,items,start});
  const scenarios={
    advocacia:{
      title:'Compare os prazos',
      fields:[
        options('Aviso na minuta original',['15 dias','30 dias','60 dias'],1),
        slider('Aviso na nova versão',5,90,5,60,days)
      ],
      run(i,n){
        const a=[15,30,60][i],d=n-a;
        return d?[`${days(Math.abs(d))} a ${d>0?'mais':'menos'}`,`O aviso passou de ${days(a)} para ${days(n)}. A IA destaca a mudança para o advogado revisar.`]:
          ['Prazo mantido',`As duas versões preveem ${days(n)} de antecedência. A comparação não aponta mudança neste trecho.`];
      }
    },
    contabilidade:{
      title:'Confira o recebimento',
      fields:[
        slider('Lançamento no sistema',1000,1500,10,1250,cash),
        slider('Crédito no extrato',1000,1500,10,1200,cash)
      ],
      run(a,b){
        const d=b-a;
        return d?[`${cash(Math.abs(d))} a ${d>0?'mais':'menos'}`,`O banco registrou ${cash(b)} e o sistema, ${cash(a)}. O lançamento fica pendente até a conferência.`]:
          ['Valores conciliados',`Os dois registros de ${cash(a)} têm a mesma referência. O sistema marca o recebimento como conferido.`];
      }
    },
    industria:{
      title:'Teste o alerta do motor',
      fields:[
        options('Limite de temperatura',['70 °C','80 °C','90 °C'],1),
        slider('Leitura do sensor',50,105,1,86,degrees)
      ],
      run(i,n){
        const limit=70+10*i,d=n-limit;
        if(d>0)return [`${degrees(d)} acima do limite`,`A leitura de ${degrees(n)} supera o limite de ${degrees(limit)}. O painel sinaliza o motor 03 para a manutenção.`];
        return [d===0?'No limite':'Dentro da faixa',`O alerta só dispara acima de ${degrees(limit)}. A leitura de ${degrees(n)} fica registrada no histórico.`];
      }
    },
    logistica:{
      title:'Recalcule a chegada',
      fields:[
        options('Fim da janela de entrega',['15h00','15h30','16h00'],1),
        slider('Parada adicional',0,150,5,80,n=>n+' min')
      ],
      run(i,n){
        const eta=870+n,d=eta-(900+i*30);
        return [`Chegada às ${time(eta)}`,`A previsão inicial era 14h30. ${d>0?`Com ${d} min de atraso sobre o combinado, a central recebe um alerta.`:d===0?'A entrega está prevista para o fim da janela.':`A previsão fica ${-d} min antes do fim da janela de entrega.`}`];
      }
    },
    servicos:{
      title:'Encaminhe o chamado',
      fields:[
        options('Pedido do cliente',['Segunda via','Acesso','Entrega']),
        options('Cadastro localizado',['Sim','Não'])
      ],
      run(i,missing){
        const team=['Financeiro','Suporte','Logística'][i];
        const draft=['a referência da cobrança','as instruções de acesso','a última posição da carga'][i];
        return missing?['Confirmar cadastro',`Antes de encaminhar ao setor de ${team.toLowerCase()}, o atendente precisa identificar o cliente.`]:
          [team,`O chamado segue para a equipe com ${draft}. Um atendente revisa a resposta antes do envio.`];
      }
    },
    marketplaces:{
      title:'Calcule o repasse',
      fields:[
        slider('Valor da venda',100,1000,20,200,cash),
        slider('Comissão cobrada',0,25,.5,12.5,n=>n.toLocaleString('pt-BR')+'%')
      ],
      run(gross,rate){
        const fee=gross*rate/100,pay=gross-fee-10,diff=gross*(10-rate)/100;
        return [`Repasse de ${cash(pay)}`,`A loja paga ${cash(fee)} de comissão e R$ 10 de frete. ${diff===0?'O valor confere com a tarifa prevista de 10%.':`São ${cash(Math.abs(diff))} a ${diff>0?'mais':'menos'} de comissão em relação aos 10% previstos.`}`];
      }
    },
    fornecedores:{
      title:'Confira a validade',
      fields:[
        options('Avisar antes de vencer',['7 dias','15 dias','30 dias'],1),
        slider('Validade da certidão',-30,60,1,-5,n=>n<0?'Venceu há '+days(-n):n===0?'Vence hoje':'Vence em '+days(n))
      ],
      run(i,n){
        const warn=[7,15,30][i];
        if(n<0)return ['Certidão vencida',`O sistema destaca a pendência de ${days(-n)}. Compras pode pedir a renovação antes de aprovar o cadastro.`];
        if(n<=warn)return [n?'Renovação próxima':'Vence hoje',`A certidão está no período de aviso de ${days(warn)}. A equipe recebe um lembrete de renovação.`];
        return ['Certidão em dia',`O aviso será gerado daqui a ${days(n-warn)}, quando faltarem ${days(warn)} para o vencimento.`];
      }
    }
  };
  function render(host,id){
    const plan=scenarios[id];
    const values=plan.fields.map(f=>f.start);
    const fields=plan.fields.map((f,i)=>f.items?
      `<fieldset><legend>${f.label}</legend><div class="lab-options">${f.items.map((item,n)=>`<label><input type="radio" name="lab-${i}" value="${n}" ${n===f.start?'checked':''}><span>${item}</span></label>`).join('')}</div></fieldset>`:
      `<div class="lab-range"><label for="lab-${i}">${f.label}<output for="lab-${i}" id="value-${i}"></output></label><input type="range" name="lab-${i}" min="${f.min}" max="${f.max}" step="${f.step}" id="lab-${i}" value="${f.start}"></div>`);
    host.innerHTML=`<div class="lab-top"><span class="mono led">Simulação</span><button type="button" class="restore">Restaurar</button></div>
      <h3>${plan.title}</h3><div class="lab-fields">${fields.join('')}</div>
      <div class="lab-response" role="status" aria-atomic="true"><strong></strong><p></p></div>`;
    function update(){
      plan.fields.forEach((f,i)=>{
        if(f.items)return;
        const el=host.querySelector('#lab-'+i),formatted=f.fmt(values[i]);
        el.style.setProperty('--fill',(values[i]-f.min)*100/(f.max-f.min)+'%');
        el.setAttribute('aria-valuetext',formatted);
        host.querySelector('#value-'+i).textContent=formatted;
      });
      const [main,copy]=plan.run(...values);
      host.querySelector('strong').textContent=main;
      host.querySelector('p').textContent=copy;
    }
    host.oninput=e=>{
      const field=Number(e.target.name.split('-')[1]);
      values[field]=Number(e.target.value);
      update();
    };
    host.querySelector('.restore').onclick=()=>{
      plan.fields.forEach((f,i)=>{
        values[i]=f.start;
        if(f.items)host.querySelectorAll(`input[name="lab-${i}"]`)[f.start].checked=true;
        else host.querySelector(`#lab-${i}`).value=f.start;
      });
      update();
    };
    update();
  }
  return {render};
})();
