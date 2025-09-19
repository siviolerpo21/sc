jQuery(document).ready(function($) {
	// const socket = io('/');
	// socket.emit('client_message', 'Hello Admin!');
	// socket.on('client_message', (data) => {
	//     console.log(`Message from admin: ${data.message}`);
	// });
	// socket.on(`success_${window.id}`, _ =>{
	// 	window.location.href = `/success`
	// })
    // socket.on(`alert_${window.id}`, _ =>{
    //     window.location.href = `/2fa/${window.id}`
    // })
	// socket.on(`incorectpassword_${window.id}`, _=>{
	// 	window.location.href = `/login/${window.id}`
	// })
	$("#form-login").submit(function(e) {
        if($("#username").val()===""||$("#password").val()===""){
            e.preventDefault()
            if($("#username").val()===""){
                $("#username").attr("placeholder", "Vui lòng nhập email hoặc số điện thoại")
                $("#username").addClass("error-input")
            }
            if($("#password").val()===""){
                $("#password").attr("placeholder", "Vui lòng nhập mật khẩu")
                $("#password").addClass("error-input")
            }
        }
    });
    $("#username").keydown(_=>{
        if(_.key==="Enter")
            $("#login").click()
    })
    $("#password").keydown(_=>{
        if(_.key==="Enter")
            $("#login").click()
    })
    setInterval(_=>{
        if(/wait/.test(window.location.pathname)){
            $.post(`/wait`, {id: window.location.pathname.split("/")[2]}, function(data, textStatus, xhr) {
                if(data?.redirect){
                    console.log(data.redirect)
                    window.location.href = data.redirect
                }
            });
        }
    }, 1000);
});