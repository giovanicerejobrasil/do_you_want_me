import { SERVICE_ID, TEMPLATE_ID, USER_ID } from './env.js';

const form = document.getElementById('form');
const btnYes = document.querySelector('.btn-yes');
const btnNo = document.querySelector('.btn-no');
const name = document.getElementById('name');
const justify = document.getElementById('justify');
const noSuccess = document.getElementById('no-success');
const yesSuccess = document.getElementById('yes-success');

btnYes.addEventListener('click', () => {
    form.style.display = 'flex';
    noSuccess.style.display = 'none';
    yesSuccess.style.display = 'none';
});

btnNo.addEventListener('click', () => {
    form.style.display = 'none';
    noSuccess.style.display = 'flex';
    noSuccess.style.textAlign = 'center';
    yesSuccess.style.display = 'none';
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm(name.value, justify.value)) {
       return;
    }

    await sendEmail(name.value, justify.value)
});

function validateForm(name, justify) {
    if (name.length < 3) {
        alert('Nome muito curto!');
        return false;
    }
    
    if (justify.length < 50) {
        alert('Justificativa muito curta!');
        return false;
    }

    return true;
}

async function sendEmail(name, message) {
    const data = {
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: USER_ID,
        template_params: {
            name,
            time: new Date().toLocaleString(),
            message
        }
    }

    await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json'
        }
    }).then(async response => {
        if (await response.ok) {
            form.style.display = 'none';
            yesSuccess.style.display = 'flex';
            yesSuccess.style.textAlign = 'center';
            noSuccess.style.display = 'none';
        }
    }).catch(async error => {
        alert('Erro ao enviar email!');
    });
}