
"use strict";
// São cenários locais com regras ilustrativas. Não consultam serviços externos.
const Simuladores=(()=>{
  const cash=n=>'R$ '+n.toLocaleString('pt-BR',{minimumFractionDigits:Number.isInteger(n)?0:2, maximumFractionDigits:2});
  const days=n=>n===1?'1 dia':n+' dias';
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
      title:"Confira a ordem de produção",
      fields:[options("Quantidade no pedido",["80 peças","120 peças","160 peças"],1),slider("Quantidade na ordem",40,200,5,100,n=>n+' peças')],
      run(i,n){
        const target=[80,120,160][i], d=n-target;
        return d?[Math.abs(d)+' peças a '+(d>0?'mais':'menos'),`O pedido prevê ${target} peças e a ordem registra ${n}. Confira o pedido em PDF antes de aprovar a produção.`]:
          ['Quantidade correta',`Os dois documentos indicam ${n} peças do modelo A4. A ordem pode seguir para aprovação.`];
      }
    },
    licencas:{
      title:"Programe a renovação",
      fields:[options("Antecedência do aviso",["15 dias","30 dias","60 dias"],1),slider("Validade da licença",-10,90,1,15,n=>n<0?'Venceu há '+days(-n):n===0?'Vence hoje':'Vence em '+days(n))],
      run(i,n){
        const warn=[15,30,60][i];
        if(n<0)return ['Licença vencida',`O vencimento ocorreu há ${days(-n)}. A equipe precisa conferir a situação e os documentos para regularização.`]
        if(n<=warn)return [n?'Avisar a equipe':'Vence hoje',`A licença já está no período de aviso de ${days(warn)}. Separe o requerimento e confira os anexos.`]
        return ['Aviso programado',`O sistema vai avisar a equipe daqui a ${days(n-warn)}, quando faltarem ${days(warn)} para o vencimento.`]
      }
    },
    triagem:{
      title:"Encaminhe o documento",
      fields:[options("Pedido do cliente",["Cobrança","Contrato","Nota fiscal"],0),options("Cadastro localizado",["Sim","Não"],0)],
      run(i,missing){
        const team=['Financeiro','Jurídico','Fiscal'][i];
        const file=['a segunda via da cobrança','a cópia do contrato','o arquivo da nota'][i];
        return missing?['Confirmar cadastro',`Antes de solicitar ${file}, confirme a identidade do cliente e a autorização de acesso.`]:
          [team,`A equipe recebe o pedido e confere se pode enviar ${file} ao solicitante.`];
      }
    },
    repasses:{
      title:"Confira o repasse",
      fields:[slider("Valor da nota fiscal",100,1000,20,200,cash),slider("Comissão no demonstrativo",0,25,0.5,12.5,n=>n.toLocaleString('pt-BR')+'%')],
      run(gross,rate){
        const fee=gross*rate/100,pay=gross-fee-10,diff=gross*(10-rate)/100;
        return [`Repasse de ${cash(pay)}`,`O demonstrativo desconta ${cash(fee)} de comissão e R$ 10 de frete. ${diff===0?'O valor confere com a tarifa prevista de 10%.':`São ${cash(Math.abs(diff))} a ${diff>0?'mais':'menos'} de comissão em relação aos 10% do contrato.`}`];
      }
    },
    documentos:{
      title:"Leia a pasta com RFID",
      fields:[options("Setor responsável",["Jurídico","Fiscal","Qualidade"],0),options("Conferência da pasta",["Completa","Falta anexo"],0)],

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
function renderRFID(host,values){
  const field=host.querySelector('.lab-fields'),out=host.querySelector('.lab-response')
  field.insertAdjacentHTML('beforeend',`<div class="reader-actions"><button type="button" class="rf-scan">${icon('radio',21)}<span></span></button>
    <span class="mono">RF-046</span></div>`)
  const button=host.querySelector('.rf-scan'),caption=button.querySelector('span')
  let state=0,owner=''
  const sectors=host.querySelectorAll('input[name="lab-0"]')
  const display=(title,summary)=>{
    out.querySelector('strong').textContent=title
    out.querySelector('p').textContent=summary
  }
  function status(){
    const team=['Jurídico','Fiscal','Qualidade'][values[0]]
    const missing=values[1]===1
    caption.textContent=state===1?'Confirmar retirada':state===2?'Ler na devolução':'Simular leitura'
    sectors.forEach(el=>el.disabled=state===2)
    if(state===0)display('Pasta 046 no arquivo','Simule a leitura da etiqueta vinculada às licenças da unidade 02. Nenhum leitor físico é necessário.')
    if(state===1)display(missing?'Conferir anexo':'Etiqueta reconhecida',missing?'A retirada fica pendente até que a pasta esteja completa. Confira o anexo e marque “Completa”.':`Licenças da unidade 02. Confirme a retirada para registrar o setor ${team} como responsável.`)
    if(state===2)display('Em uso pelo setor '+owner,missing?'Retirada às 09h20. Falta um anexo. Confira o conteúdo da pasta antes de concluir a devolução.':'Retirada às 09h20. Leia a etiqueta novamente para registrar a devolução ao arquivo.')
    if(state===3)display('Devolução registrada',`Pasta 046 devolvida às 16h10 pelo setor ${owner}. Os anexos foram conferidos e a pasta está disponível.`)
  }
  button.onclick=()=>{
    if(state===0||state===3)state=1
    else if(values[1]===1){
      display('Pasta incompleta','A operação ficou pendente. Confira o anexo e marque “Completa” antes de prosseguir.')
      return
    }else if(state===1){owner=['Jurídico','Fiscal','Qualidade'][values[0]];state=2}
    else state=3
    status()
  }
  status()
  return {update:status,clear(){state=0;owner='';status()}}
}
  function render(host,id){
    const plan=scenarios[id];
    const values=plan.fields.map(f=>f.start);
    const fields=plan.fields.map((f,i)=>f.items?
      `<fieldset><legend>${f.label}</legend><div class="lab-options">${f.items.map((item,n)=>`<label><input type="radio" name="lab-${i}" value="${n}" ${n===f.start?'checked':''}><span>${item}</span></label>`).join('')}</div></fieldset>`:
      `<div class="lab-range"><label for="lab-${i}">${f.label}<output for="lab-${i}" id="value-${i}"></output></label><input type="range" name="lab-${i}" min="${f.min}" max="${f.max}" step="${f.step}" id="lab-${i}" value="${f.start}"></div>`);
    host.innerHTML=`<div class="lab-top"><span class="mono led">Simulação</span><button type="button" class="restore">Restaurar</button></div>
      <h3>${plan.title}</h3><div class="lab-fields">${fields.join('')}</div>
      <div class="lab-response" role="status" aria-atomic="true"><strong></strong><p></p></div>`;
    const rfid=id==='documentos'?renderRFID(host,values):null;
    function update(){
      if(rfid)return rfid.update();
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
      rfid?.clear();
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
