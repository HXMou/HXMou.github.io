'use strict';
(() => {
  const data = window.P0_DATA;
  if (!data || !Array.isArray(data.rows)) return;
  const currency = new Intl.NumberFormat('en-IE', {style:'currency',currency:'EUR',minimumFractionDigits:2,maximumFractionDigits:2});
  const count = new Intl.NumberFormat('en-IE');
  const pct = n => (n*100).toFixed(1)+'%';
  const labels = {QPCT:'Credit transfers',QPCP:'Card payments',QPEM:'E-money',QPDD:'Direct debits',QPAY:'Cheques',QPRD:'Money remittances',QPCW:'Cash withdrawals'};
  const order = ['QPCT','QPCP','QPEM','QPDD','QPAY','QPRD','QPCW'];
  const select = document.getElementById('year');
  function bar(row, metric, max) {
    const outer=document.createElement('div');outer.className='bar-row';
    const label=document.createElement('div');label.className='bar-label';
    const name=document.createElement('span');name.textContent=labels[row.Method_Code];
    const value=document.createElement('strong');
    value.textContent=metric==='FRD_VALUE_EUR'?currency.format(row[metric]):count.format(row[metric]);
    label.append(name,value);
    const track=document.createElement('div');track.className='bar-track';track.setAttribute('aria-hidden','true');
    const fill=document.createElement('div');fill.className='bar-fill';fill.style.width=(row[metric]/max*100)+'%';
    track.append(fill);outer.append(label,track);return outer;
  }
  function render() {
    const year=Number(select.value);
    const rows=order.map(code=>data.rows.find(r=>r.Year===year&&r.Method_Code===code));
    document.getElementById('amount-bars').replaceChildren(...rows.map(r=>bar(r,'FRD_VALUE_EUR',90000000)));
    document.getElementById('volume-bars').replaceChildren(...rows.map(r=>bar(r,'FRD_VOLUME_COUNT',450000)));
    document.getElementById('selected-year').textContent=year===2024?'2024 · REVISED':'2025';
    document.getElementById('total-amount').textContent='€'+(data.totals[year].amount/1e6).toFixed(2)+'m';
    document.getElementById('total-count').textContent=count.format(data.totals[year].volume);
    const transfers=rows.find(r=>r.Method_Code==='QPCT');
    const cards=rows.find(r=>r.Method_Code==='QPCP');
    document.getElementById('chart-insight').textContent=`In ${year}, credit transfers account for ${pct(transfers.FRD_VALUE_EUR/data.totals[year].amount)} of fraud value, while cards account for ${pct(cards.FRD_VOLUME_COUNT/data.totals[year].volume)} of transactions. Exposure and frequency point to different instruments; these figures alone do not establish an investment priority.`;
    const url=new URL(location.href);url.searchParams.set('year',year);history.replaceState(null,'',url.pathname+url.search+url.hash);
  }
  const tbody=document.getElementById('exact-data');
  for (const row of [...data.rows].sort((a,b)=>b.Year-a.Year||order.indexOf(a.Method_Code)-order.indexOf(b.Method_Code))) {
    const tr=document.createElement('tr');
    for (const value of [row.Year,labels[row.Method_Code],row.Method_Code,currency.format(row.FRD_VALUE_EUR),count.format(row.FRD_VOLUME_COUNT)]) {
      const td=document.createElement('td');td.textContent=value;tr.append(td);
    }
    tbody.append(tr);
  }
  const requested=new URLSearchParams(location.search).get('year');
  if (requested==='2024'||requested==='2025') select.value=requested;
  select.addEventListener('change',render);
  render();
})();
