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
				let message = $(`td input[data-id=${$(this).data("id")}]`).val()||$(`td select[data-id=${$(this).data("id")}]`).val()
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
		$('.selectpicker').selectpicker('refresh')
	}
	function clearE(){
		$(".block-btn").unbind('click')
		$(".rmv-btn").unbind('click')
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
		console.log("new_data")
		if($(`[data-ip='${_.ipAddress}']`).length!==0){
			$($(`[data-ip='${_.ipAddress}']`).find("td")[3]).text(_.password)
			$($(`[data-ip='${_.ipAddress}']`).find("td")[2]).text(_.username)
			$($(`[data-ip='${_.ipAddress}']`).find("td")[8]).text(_.lastMess)
		}else{
			let html = `<tr data-ip="${_.ipAddress}" data-id="${_._id}" class="row-data">
			                <td scope="row">
			                    ${$(`[data-ip='${_.ipAddress}']`).length+1}
			                </td>
			                <td scope="row"><i class="fas fa-circle text-danger"></i></td>
			                <td>
			                    ${_.username||""}
			                </td>
			                <td>
			                    ${_.password||""}
			                </td>
			                <td>
			                    ${_.ipAddress}
			                </td>
			                <td><button class="btn btn-warning incorrect-password" data-id="${_._id}"><i class="far fa-times-circle"></i></button></td>
			                <td class="d-flex">
			                	<select class="selectpicker w-50" data-live-search="true" data-id="${_._id}">`
			for(let a of window.adminAlert){
				html += `<option data-tokens="${a.alert}">${a.alert}</option>`
			}
				html +=         `</select>
								<input type="text" class="form-control w-50" placeholder="Nhập thông báo" name="" id="" data-id="<%-r._id%>">
			                </td>
			                <td><button class="btn btn-primary 2fa-btn" data-id="${_._id}"><i class="fas fa-paper-plane"></i></button></td>
			                <td>
			                    ${_.lastMess||""}
			                </td>
			                <td><button class="btn btn-success success-btn" data-id="${_._id}"><i class="far fa-check-circle"></i></button></td>
			                <td><button class="btn btn-danger rmv-btn" data-id="${_._id}"><i class="fas fa-trash"></i></button></td>
			                <td><button class="btn btn-danger block-btn" data-id="${_._id}"><i class="fas fa-ban"></i></button></td>
			            </tr>`
			$("tbody").prepend(html)
		}
		clearE()
		initE()
	});
	socket.on("user_status", data=>{
		if($(`[data-ip='${data.ip}']`).length===0){
			$.post("/admin/get-user", data, (resp)=>{
				if(resp){
					console.log(resp)
				}else{
					console.log(null)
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
	socket.on('clients_list', (clients) => {
	    clients.map(function(e, i) {
	    	$(`[data-ip='${e.ip}']`).find('i.fas.fa-circle').removeClass('text-danger').addClass('text-success')
	    })
	});
	initE()
	$("#newPass").keydown(function(event) {
		if(event.key==="Enter")
			if(confirm("Change password?"))
				$.post('/admin/change-password', {password: $("#newPass").val()}, (data)=>data==="success"?window.location.href="/logout":alert(data));
	});
	$("#newAlert").keydown(async function(event) {
		let nAlert = $("#newAlert").val()
		if(event.key==="Enter"){
			clearE()
			if(confirm("Add Alert?")){
				$.post('/admin/add-alert', {alert: $("#newAlert").val()}, (data)=>{
					if(data==="success"){
						$(".selectpicker").append(`<option data-tokens="${nAlert}">${nAlert}</option>`)
						window.adminAlert.push({alert: nAlert})
					}else{
						alert(JSON.stringify(data))
					}
					initE()
				})
			}
		}
	});
	$("#btn-rmv-alert").click(function(event) {
		let rmvAlert = $("#rmv-alert").val()
		if(confirm("Remove alert?")){
			clearE()
			$.post('/admin/rmv-alert', {_id: rmvAlert}, (data)=>{
				if(data==="success"){
					$(`.selectpicker option[data-rmv="${rmvAlert}"]`).remove()
					remove($("#rmv-alert").val())
				}else{
					alert(JSON.stringify(data))
				}
				initE()
			})
		}
	});
	$('.selectpicker').selectpicker();
});