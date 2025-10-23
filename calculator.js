 function a(){
      document.getElementById("result").value += event.target.value;
    }
    function cal(){
      document.getElementById("result").value += event.target.value;
    }
    function clr(){
      document.getElementById("result").value = "";
    }
    function eq(){
      let x = document.getElementById("result").value;
      let y = eval(x);
      document.getElementById("result").value = y;
    }