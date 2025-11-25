$("#colorSelect").on("click",function(){
    let color =$("#colorSelect").val();
    $("#myBtn").css("background",color);
});

$("#paddingSelect").on("click",function(){
    let pad =$("#paddingSelect").val()+ "px";
    $("#myBtn").css("padding",pad);
});
$("#myBtn").on("click",function(){
    let randNum = Math.floor(Math.random()*1000);
    $("#randBox").html("عدد تصادفی:"+randNum)
})