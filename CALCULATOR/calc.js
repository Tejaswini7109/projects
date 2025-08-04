function appendval(op){
    let res=document.querySelector(".input-box");
    if (op=='='){
        res.value=eval(res.value);
    }
    
    else if (res.value=='0')
    {
      res.value=op;
      res.style.fontSize = "100px";
    }
    else if(op=='AC'){
      res.value='0';
      res.style.fontSize = "200px";
    }
    else if(op=='DEL')
    { 
      if (res.value.length==1)
      {
        res.value='0';
        res.style.fontSize = "200px";
      }
      else
      {
      res.value=res.value.slice(0,res.value.length-1);
      res.style.fontSize = "100px";
      }
    }
    else
    {  
       res.value+=op;
       res.style.fontSize = "100px";
    }
  }
    