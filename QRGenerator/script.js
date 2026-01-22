let imgBox = document.getElementById('imgBox')
let qrImage = document.getElementById('qrImage')
let qrText = document.getElementById('qrText')

function generator(){
    let text = qrText.value.trim()
    if(text.length > 0){
        qrImage.src = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + text;
        imgBox.classList.add('show-img')
    }else{
        qrText.classList.add('error');
        imgBox.classList.remove('show-img');
        qrImage.src = '';
        setTimeout(() => {
            qrText.classList.remove()
        },1000);
        
    }
}