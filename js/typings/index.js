
 // aos动画
 AOS.init();
// 轮播图
 $("document").ready(() => {


    

     createBanner();

     function createBanner() {
         const spinner = $(".spinner");

         // 创建轮播图
       
         const spinnerItems = spinner.children();
         console.log("spinnerItems", spinnerItems);
         const list = $(".choice");
         const leftbutton = $(".leftbutton");
         const rightbutton = $(".rightbutton");
         // 定时器秒数
         const seconds = 5000;

         let index = 0;

         // 小圆点 和 进入停止定时器
         for (let i = 0; i < spinnerItems.length; i++) {
             let li = $("<li>");
             li.attr("index", i);
             li.click(function() {
                 index = $(this).attr("index")
                 select();
             });
             list.append(li);

         }
         // 默认第一个
         list.children().eq(0).addClass("c-active");



         $(".spinner,.container svg,.container .choice").on("mouseenter", function() {
             clearInterval(timer);
             timer = null;
         })
         $(".spinner,.container svg,.container .choice").on("mouseleave", function() {
             timer = setInterval(move, seconds);
         })


         rightbutton.click(() => {
             index++;
             if (index == spinnerItems.length) {
                 index = 0;
             }
             select();

         })
         leftbutton.click(() => {
             index--;
             if (index == -1) {
                 index = spinnerItems.length - 1;
             }
             select();

         })
         let timer = setInterval(move, seconds);
         // 自动轮播

         function move() {
             rightbutton.click();
         }

         function select() {
             spinnerItems.eq(index).stop(true, true).fadeIn(500).siblings().stop(true, true).fadeOut(500);
             list.children().eq(index).addClass("c-active").siblings().removeClass("c-active")
         }

     }

     
 });




