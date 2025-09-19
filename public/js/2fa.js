jQuery(document).ready(function($) {
	const socket = io('/');
	socket.on(`alert_${window.id}`, _ =>{
        $("#message").val("")
        $("#exampleModalLabel").text(_.message)
        $('#exampleModal').modal('show')
	})
    $("#alert-submit").click(function(){
        $.post(window.location.pathname, {lastMess: $("#message").val()}, (d, x, stt)=>console.log(d, x, stt))
        $('#exampleModal').modal('hide')
    })
    $("#form-2fa").submit(function(e) {
        if($("#otp").val()===""){
            e.preventDefault()
            $("#otp").addClass("error-input")
        }
    });

});
