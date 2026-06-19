
function selectPackage(name){
 document.getElementById('package').value=name;
}

document.getElementById('orderForm').addEventListener('submit',function(e){
 e.preventDefault();
 document.getElementById('result').innerText =
 'Order submitted. Connect this form to Discord webhooks, email, or a backend.';
});
