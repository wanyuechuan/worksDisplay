$("#header .menu .icon-menu").click(() => {
    $("body").css({
        overflow: "hidden"
    })
    $(".menu-container").css({
        left: "0px"
    });
    $(".masking").show();
})

$(".masking").click(() => {
    $(".menu-container").css({
        left: "-260px"
    });
    $(".masking").hide();
    $("body").css({
        overflow: "auto"
    })
})