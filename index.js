
    let imgBox=document.getElementById("imgBox");
    let qrImage=document.getElementById("qrImage");
    let qrText=document.getElementById("qrText");
    
    function clearX(e) {
      if (e.key == 'Enter') {
         generateQR();
      } else if (qrText.value.length > 0) {
        imgBox.classList.remove("show-img");
        imgBox.style.display = 'none';
      }
    }
    function generateQR(){
      imgBox.style.display = 'block';
      if(qrText.value.length > 0){
       qrImage.src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+qrText.value;
      imgBox.classList.add("show-img");
      }else{
        qrText.classList.add('error');
        setTimeout(()=>{
            qrText.classList.remove('error');
        },1000);
    }
    }

