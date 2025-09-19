jQuery(document).ready(function($) {
	$("#remember").change(function(event) {
        localStorage.remember = $(this).prop('checked')
    });
    if(localStorage.remember==="true"){
        $("#remember").prop('checked', true)
    }
    if($("input[name='username']").val()===""){
      if(localStorage.username){
          $("input[name='username']").val(localStorage.username)
      }
      if(localStorage.password){
          $("input[name='password']").val(localStorage.password)
      }
    }
    $("#formLogin").submit(_=>{
        if($("#remember").prop('checked')){   
            localStorage.username = $("input[name='username']").val()
            localStorage.password = $("input[name='password']").val()
        }else{
            localStorage.username = ""
            localStorage.password = ""
        }
    })
    $("#show-pw").click(function(event) {
    	if($(this).attr("status")==="false"){
    		$(this).children('i').removeClass('mdi-eye').addClass('mdi-eye-off')
    		$("input[name='password']").attr('type', 'text')
    	}else{
    		$(this).children('i').removeClass('mdi-eye-off').addClass('mdi-eye')
    		$("input[name='password']").attr('type', 'password')
    	}
    	$(this).attr("status", $(this).attr("status")==="false")
    });
});