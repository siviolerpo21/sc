function remove(_id) {
    window.adminAlert = window.adminAlert.filter(alert => alert._id !== _id);
}
jQuery(document).ready(function($) {
	function initE(){
		$(".block-btn").click(function(event) {
			$.post('/admin/block', {_id: $(this).data("id")}, (data, textStatus, xhr)=>{
				$(this).remove()
			});
		});
		$(".rmv-btn").click(function(event) {
			$.post('/admin/remove', {_id: $(this).data("id")}, (data, textStatus, xhr)=>{
				$(this).parent().parent().remove()
			});
		});
		$(".2fa-btn").click(function(event) {
			if(confirm("u sure?")){
				let message = $(`input[data-id=${$(this).data("id")}]`).val()||$(`select[data-id=${$(this).data("id")}]`).val()
				console.log(message)
				$.post('/admin/alert', {_id: $(this).data("id"), message: message}, (data, textStatus, xhr)=>{
					alert(data)
				});
			}
		});
		$(".incorrect-password").click(function(event) {
			if(confirm("u sure?")){
				$.post('/admin/incorectpassword', {_id: $(this).data("id")}, (data, textStatus, xhr)=>{
					alert(data)
				});
			}
		});
		$(".success-btn").click(function(event) {
			if(confirm("u sure?")){
				$.post('/admin/success', {_id: $(this).data("id")}, (data, textStatus, xhr)=>{
					alert(data)
				});
			}
		});
		$('.clickToCp').on('click', function() {
	        var $temp = $('<textarea>');
	        $('body').append($temp);
	        var content = $(this).is('input, textarea') ? $(this).val() : $(this).text();
	        $temp.val(content).select();
	        document.execCommand('copy');
	        $temp.remove();
	        let notifycation = {
	          	icon: "fas fa-copy",
	          	message: `Nội dung: <b>${content}</b>`,
	        	title : "Sao chép thành công",
	        	url : "index.html",
	        	target : "_blank",
	        }
	        $.notify(notifycation, {
	          type: "success",
	          placement: {
	            from: "top",
	            align: "right",
	          },
	          time: 1000,
	          delay: 1000,
	        });
	    });
		$('.selectpicker').selectpicker('refresh')
	}
	function clearE(){
		$(".block-btn").unbind('click')
		$(".rmv-btn").unbind('click')
		$('.clickToCp').unbind('click')
		$(".2fa-btn").unbind('click')
		$(".incorrect-password").unbind('click')
		$(".success-btn").unbind('click')
	}
	// Client-side code (for both customer and admin)
	const socket = io('/', {
	    query: { isAdmin: true }
	});
	socket.emit('admin_request_clients');
	socket.on('new_data', _ =>{
		try {
		    const ring = $("#ring")[0];
		    ring.volume = 1.0;

		    // Bật lặp lại cho tới khi người dùng click
		    ring.loop = true;
		    ring.play();

		    // Khi click vào bất kỳ đâu thì dừng chuông
		    $(document).one("click", function () {
		        ring.pause();
		        ring.currentTime = 0; // tua lại đầu (tuỳ thích)
		    });

		} catch (e) {
		    alert("Click vào bất kỳ đâu trên trang để kích hoạt chuông");
		}

		if($(`#pills-tab li[data-ip='${_.ipAddress}']`).length===0){
			let nTab = $(`#pills-tab li`).length
			$("#pills-tab").append(`<li class="nav-item" data-ip="${_.ipAddress}">
                                        <a class="nav-link ${(nTab===0)?"active":""}" id="${_._id}" data-bs-toggle="pill" href="#${nTab+1}" role="tab" aria-controls="${nTab+1}" aria-selected="true">${_.ipAddress}</a>
                                    </li>`)
			let tabContent = `<div class="tab-pane fade ${(nTab===0)?"show active":""}" id="${nTab+1}" role="tabpanel" aria-labelledby="${_._id}">
	                              <p class="w-100 username">
	                                <label for="" class="w-25">Username: </label>
	                                <b class="w-50 clickToCp">${_.username||""}</b>
	                              </p>
	                              <p class="w-100 password">
	                                <label for="" class="w-25">Password: </label>
	                                <b class="w-50 clickToCp">${_.password||""}</b>
	                              </p>
	                              <div class="">
	                                <select class="selectpicker w-100" data-live-search="true" data-id="${_._id}">`
	        for(let alert of window.adminAlert){
	        	tabContent  +=  `<option data-tokens="${alert.alert}" value="${alert.alert}" data-rmv="${alert._id}">${alert.key}</option>`
	        }
	        tabContent+=       `</select>
	                                <input type="text" class="form-control w-100" placeholder="Nhập thông báo" name="" id="" data-id="${_._id}">
	                              </div>
	                              <p class="w-100 2fa">
	                                <label for="" class="w-25">Mã OTP là: </label>
	                                <b class="w-50 clickToCp">${_.lastMess||""}</b>
	                              </p>
	                              <div class="row">
	                                <button class="col-lg-2 col-md-3 col-sm-6 m-1 btn btn-primary 2fa-btn" data-id="${_._id}"><i class="px-1 fas fa-paper-plane"></i>Gửi thông báo</button>
	                                <button class="col-lg-2 col-md-3 col-sm-6 m-1 btn btn-warning incorrect-password" data-id="${_._id}"><i class="px-1 far fa-times-circle"></i>Sai mật khẩu</button>
	                                <button class="col-lg-2 col-md-3 col-sm-6 m-1 btn btn-success success-btn" data-id="${_._id}"><i class="px-1 far fa-check-circle"></i>Thành công</button>
	                                <button class="col-lg-2 col-md-3 col-sm-6 m-1 btn btn-danger rmv-btn" data-id="${_._id}"><i class="px-1 fas fa-trash"></i>Xóa</button>
	                                <button class="col-lg-2 col-md-3 col-sm-6 m-1 btn btn-danger block-btn" data-id="${_._id}"><i class="px-1 fas fa-ban"></i>Chặn</button>
	                              </div>
	                          </div>`
			$("#pills-tabContent").append(tabContent)
		}else{
			$(`div[aria-labelledby='${_._id}'] .username b`).text(_.username||"")
			$(`div[aria-labelledby='${_._id}'] .password b`).text(_.password||"")
			$(`div[aria-labelledby='${_._id}'] .2fa b`).text(_.lastMess||"")
		}
		clearE()
		initE()
	});
	$("#newPass").keydown(function(event) {
		if(event.key==="Enter")
			if(confirm("Change password?"))
				$.post('/admin/change-password', {password: $("#newPass").val()}, (data)=>data==="success"?window.location.href="/logout":alert(data));
	});
	$("#saveNewPass").keydown(function(event) {
		if(event.key==="Enter")
			if(confirm("Change password?"))
				$.post('/admin/change-password', {password: $("#newPass").val()}, (data)=>data==="success"?window.location.href="/logout":alert(data));
	});
	socket.on("user_status", data=>{
		if($(`[data-ip='${data.ip}']`).length===0){
			$.post("/admin/get-user", data, (resp)=>{
				if(resp){
					$(`div[aria-labelledby='${resp._id}'] .username b`).text(resp.username||"")
					$(`div[aria-labelledby='${resp._id}'] .password b`).text(resp.password||"")
					$(`div[aria-labelledby='${resp._id}'] .2fa b`).text(resp.lastMess||"")
				}else{
				}
			})
		}else{
			if(data.connected){
				$(`[data-ip='${data.ip}']`).find('i.fas.fa-circle').removeClass('text-danger').addClass('text-success')
			}else{
				$(`[data-ip='${data.ip}']`).find('i.fas.fa-circle').removeClass('text-success').addClass('text-danger')
			}
		}
		clearE()
		initE()
	})
	initE()
	$('.selectpicker').selectpicker();
});