const menu = document.getElementById('menu');
const menudropdown = document.querySelector('.menudropdown');

menu.addEventListener('click', () => {
menudropdown.classList.toggle('active');
});

document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();
    var name = document.getElementById('firstname').value;{
        if(name === ''){
            console.log('First name is required');
        }
        else{
    console.log('Your first name is ' + name);
    }
    }
    var lastname = document.getElementById('lastname').value;{
        if(lastname === ''){
            console.log('Last name is required');
        }
        else{
    console.log('Your last name is ' + lastname);
    }
    }
    var date = document.getElementById('dobday').value;{
        if(date === ''){
            console.log('Date of birth is required');
        }
        else{
    console.log('Your date of birth is ' + date);}
    }
    var month = document.getElementById('dobmonth').value;{
        if(month === ''){
            console.log('month of birth is required');
        }
        else{
    console.log('Your month of birth is ' + month);}
    }
    var year = document.getElementById('dobyear').value;{
        if(year === ''){
            console.log('Date of birth is required');
        }
        else{
    console.log('Your year of birth is ' + year);}
    }
    var gen = document.querySelector('input[name="gender"]:checked');
    if (!gen) {
    console.log('Gender is required');
    } else {
    console.log('Your gender is ' + gen.value);
    }   
    var email = document.getElementById('email').value;{
        if(email === ''){
            console.log('Email is required');
     }
        else{
    console.log('Your email is ' + email);
    }    

    }
    var pass = document.getElementById('pass').value;{
        if(pass === ''){
            console.log('Password is required');
    }
    else{
    console.log('Your password is ' + pass);
    }
}
});