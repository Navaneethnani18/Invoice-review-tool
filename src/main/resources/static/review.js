export function review(text, history=[]) {
  const lines=text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const issues=[];
  const get=(label,pattern)=>{
    const matches=lines.map(s=>s.match(pattern)).filter(Boolean);
    if(matches.length!==1){issues.push(label+(matches.length?' appears multiple times':' missing or unreadable'));return '';}
    return matches[0][1].trim();
  };
  const vendor=get('Vendor',/^(?:vendor|supplier)\s*:\s*(.+)$/i);
  const number=get('Invoice number',/^invoice\s*(?:no\.?|number|#)\s*:?\s*([\w/-]+)$/i);
  const date=(label,re)=>{
    const value=get(label,re);
    if(value && (!/^\d{4}-\d\d-\d\d$/.test(value)||isNaN(Date.parse(value))||new Date(value).toISOString().slice(0,10)!==value))issues.push(label+' requires a valid ISO date');
    return value;
  };
  const issued=date('Invoice date',/^(?:invoice date|issued)\s*:\s*(.+)$/i);
  const due=date('Due date',/^due date\s*:\s*(.+)$/i);
  if(due && issued && !issues.some(s=>s.includes('valid ISO date')) && due<issued)issues.push('Check date order');
  const money='(\\d{1,8}\\.\\d{2})';
  const amounts=['Subtotal','Tax','Total'].map(label=>get(label,new RegExp('^'+label+'\\s*:\\s*'+money+'$','i')));
  const cents=s=>Number(s.replace('.',''));
  const items=[];
  for(const line of lines){
    const row=line.match(new RegExp('^(.+?)\\s+(\\d{1,5})\\s+'+money+'\\s+'+money+'$'));
    if(!row)continue;
    const [,description,quantity,price,amount]=row;
    items.push({description,quantity,price,amount});
    if(Number(quantity)*cents(price)!==cents(amount))issues.push('Check line arithmetic for '+description);
  }
  if(!items.length)issues.push('No complete item rows');
  if(amounts[0] && items.reduce((n,i)=>n+cents(i.amount),0)!==cents(amounts[0]))issues.push('Item sum differs from subtotal');
  if(amounts.every(Boolean)&&cents(amounts[0])+cents(amounts[1])!==cents(amounts[2]))issues.push('Subtotal plus tax differs from total');
  const key=vendor&&number?JSON.stringify([vendor.toLowerCase().replace(/\s+/g,' '),number.toUpperCase()]):'';
  if(key&&history.includes(key))issues.push('Possible duplicate of a previously reviewed invoice');
  return {vendor,number,issued,due,items,amounts,issues,key};
}
