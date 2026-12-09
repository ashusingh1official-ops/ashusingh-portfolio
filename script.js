
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

// Credit / Debit Note amount calculator: adjustment base = quantity × rate; GST = base × GST%.
const noteType = document.getElementById('noteType');
const quantity = document.getElementById('quantity');
const rate = document.getElementById('rate');
const gst = document.getElementById('gst');
const reason = document.getElementById('reason');
const totalAmount = document.getElementById('totalAmount');
const baseAmount = document.getElementById('baseAmount');
const gstAmount = document.getElementById('gstAmount');
const resultLabel = document.getElementById('resultLabel');
const calcMessage = document.getElementById('calcMessage');
const currency = value => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(value);
function calculateNote(){
  const qty = Math.max(0, Number(quantity.value) || 0);
  const unitRate = Math.max(0, Number(rate.value) || 0);
  const taxRate = Math.min(100, Math.max(0, Number(gst.value) || 0));
  const base = qty * unitRate;
  const tax = base * taxRate / 100;
  const total = base + tax;
  const isCredit = noteType.value === 'credit';
  resultLabel.textContent = isCredit ? 'Estimated Credit Note' : 'Estimated Debit Note';
  baseAmount.textContent = currency(base);
  gstAmount.textContent = currency(tax);
  totalAmount.textContent = currency(total);
  calcMessage.textContent = `${isCredit ? 'Credit' : 'Debit'} adjustment for ${reason.options[reason.selectedIndex].text.toLowerCase()}. Amount is an estimate; verify invoice, tax, and posting rules with Finance.`;
}
[noteType,quantity,rate,gst,reason].forEach(el=>el.addEventListener('input',calculateNote));
document.getElementById('resetCalc').addEventListener('click',()=>{
  noteType.value='credit'; reason.value='return'; quantity.value='1'; rate.value='1000'; gst.value='18'; calculateNote();
});
calculateNote();
