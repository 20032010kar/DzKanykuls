'use strict';

const colorForm = document.getElementById('colorForm');
const colorsList = document.getElementById('colorsList');

document.addEventListener('DOMContentLoaded', renderColors);

colorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('colorName').value.trim();
    const type = document.getElementById('colorType').value;
    const code = document.getElementById('colorCode').value.trim();

    if (validate(name, type, code)) {
        const colors = JSON.parse(localStorage.getItem('myColors') || '[]');
        colors.push({ name, type, code });
        localStorage.setItem('myColors', JSON.stringify(colors));
        
        colorForm.reset();
        renderColors();
    }
});

function validate(name, type, code) {
    let isValid = true;
    const existingColors = JSON.parse(localStorage.getItem('myColors') || '[]');
    
    const nameError = document.getElementById('nameError');
    nameError.textContent = '';
    if (!/^[A-Za-z]+$/.test(name)) {
        nameError.textContent = 'Color must contain only letters';
        isValid = false;
    } else if (existingColors.some(c => c.name.toLowerCase() === name.toLowerCase())) {
        nameError.textContent = 'Name must be unique';
        isValid = false;
    }

    const codeError = document.getElementById('codeError');
    codeError.textContent = '';
    let regex;

    if (type === 'RGB') {
        regex = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d),(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d),(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
    } 
    else if (type === 'RGBA') {
        regex = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d),(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d),(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d),(0|1|0\.\d+)$/;
    } 
    else if (type === 'HEX') {
        regex = /^#[0-9A-Fa-f]{6}$/;
    }

    if (!regex.test(code)) {
        codeError.textContent = `Invalid ${type} format`;
        isValid = false;
    }
    return isValid;
}

function renderColors() {
    const colors = JSON.parse(localStorage.getItem('myColors') || '[]');
    colorsList.innerHTML = '';
    
    colors.forEach(({ name, type, code }) => {
        const div = document.createElement('div');
        div.className = 'color-card';
        
        if (type === 'HEX') div.style.backgroundColor = code;
        else if (type === 'RGB') div.style.backgroundColor = `rgb(${code})`;
        else if (type === 'RGBA') div.style.backgroundColor = `rgba(${code})`;
        
        div.innerHTML = `
            <h3>${name.toUpperCase()}</h3>
            <p>${type}</p>
            <p><strong>${code}</strong></p>
        `;
        
        colorsList.appendChild(div);
    });
}
 
