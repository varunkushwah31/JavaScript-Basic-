let eyeIcon = document.getElementById('eyeicon')
let password = document.getElementById('Password')

eyeIcon.onclick = function(){
    if(password.type == 'password'){
        password.type = 'text';
        eyeIcon.src = 'eye-icons/eye-open.png'
    }else{
        password.type = 'password';
        eyeIcon.src= 'eye-icons/eye-close.png'
    }
}