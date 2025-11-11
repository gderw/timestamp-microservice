const input = document.getElementById('dateInput');
const go = document.getElementById('go');
const current = document.getElementById('current');
const result = document.getElementById('result');


function show(obj){
result.textContent = JSON.stringify(obj, null, 2);
}


async function fetchDate(val) {
const url = val ? `/api/${encodeURIComponent(val)}` : '/api';
try {
const res = await fetch(url);
const json = await res.json();
show(json);
} catch (err) {
show({ error: 'Network Error' });
}
}


go.addEventListener('click', () => fetchDate(input.value.trim()));
current.addEventListener('click', () => { input.value = ''; fetchDate(''); });


// allow Enter key
input.addEventListener('keydown', (e) => { if(e.key === 'Enter') fetchDate(input.value.trim()); });