const res=document.querySelector(".input-box");
function appendval(op)
{   
    if(res.value=='0')
    {
      res.value=op;
    }
    else
    {
      res.value+=op;
    }
    res.classList.add('input-alter');  
}
function allClear()
{
      res.value='0';
      res.classList.remove('input-alter');
}
function del()
{
   if (res.value.length==1)
      {
        res.value='0';
        res.classList.remove('input-alter');
      }
      else
      {
      res.value=res.value.slice(0,res.value.length-1);
      res.classList.add('input-alter');
      }
}
function asses()
{  
  res.value=eval(res.value);
  res.classList.add('input-alter');
}