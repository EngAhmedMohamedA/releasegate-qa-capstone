const role=document.querySelector('#role');
let token='';

document.querySelector('#login').addEventListener('click',()=>{
  token=role.value==='admin'?'Bearer admin-token':'Bearer customer-token';
  document.querySelector('#session').textContent='Signed in as '+role.value;
});

fetch('/api/products').then(response=>response.json()).then(products=>{
  const list=document.querySelector('#products');
  for(const product of products){
    const item=document.createElement('li');
    const price=document.body.dataset.seedFaultUi==='true'?999:product.price;
    item.textContent=product.name+' — '+price+' EGP';
    list.append(item);
  }
});

document.querySelector('#order').addEventListener('click',async()=>{
  const response=await fetch('/api/orders',{method:'POST',headers:{'content-type':'application/json',authorization:token},body:JSON.stringify({items:[{productId:1,quantity:1}]})});
  const result=await response.json();
  document.querySelector('#order-status').textContent=response.ok?'Order '+result.id+' placed, total '+result.total+' EGP':result.error;
});

document.querySelector('#ask').addEventListener('click',async()=>{
  const response=await fetch('/api/assistant',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({question:document.querySelector('#question').value})});
  document.querySelector('#answer').textContent=(await response.json()).answer;
});
