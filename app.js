document.getElementById('operations').onclick=e=>{const op=e.target.dataset.op;if(!op)return;const a=document.getElementById('a').value,b=document.getElementById('b').value;if (a.trim() === '' || b.trim() === '') {
    alert('Please enter both numbers');
    return;
}
if (!Number.isFinite(Number(a)) || !Number.isFinite(Number(b))) {
    alert('Please enter valid numbers');
    return;
}
let result;

switch (op) {
    case '+':
        result = Number(a) + Number(b);
        break;

    case '-':
        result = Number(a) - Number(b);
        break;

    case '*':
        result = Number(a) * Number(b);
        break;

    case '/':
        if (Number(b) === 0) {
            alert('Cannot divide by zero');
            return;
        }
        result = Number(a) / Number(b);
        break;
}
document.getElementById('result').textContent = 'Result: ' + result;
};
