//서브메뉴
const gnb = $('.gnb');
const lnb = $('.lnb');
console.log(gnb, lnb);

lnb.hide(); //모든 서브 숨기기
gnb.on('mouseover',function(){
    //lnb.show();
    lnb.stop().slideDown(1000);
})
gnb.on('mouseout',function(){
    //lnb.hide();
    lnb.stop().slideUp(1000);
})

//이미지 슬라이드
//3초 간격으로 아래 -> 위 변경
const slide = $('.slide_wrapper');
console.log(slide);
/* .slide.wrapper {transform;translateY(0, -300. -600)} */
//js경우
/* .slide.style.transform = translateY(0); */
//jq경우
//slide.css('transform', `translateY(-${300*2}px)`);

//매초마다 반복하는 타이머 함수
//setInterval(function(){},3000);
let num = 0;
setInterval(function () {
    num++;
    if (num > 2) num = 0;
    console.log(num);
    slide.css('transform', `translateX(-${1200 * num}px)`);
}, 3000);

//공지사항, 갤러리 탭
//각 제목 클릭시 active 활성화 대상 변경하기
//각 제목 클릭시 해당내용 보이고 나머지 숨기기
const title = $('.c1 .title a');
const contents = $('.c1 .contents > div');
consol.log(title, contents);

contents.eq(1).hide(); //eq번째 숨기기
//js의 경우(위)
//js의 경우
//title[0].classList.remove('active');
//title[1].classList.add('active');

//js의 경우
//title[0].addEventListener('click',function(){})
//title[1].addEventListener('click',function(){})
//fo(let i of title){i.addEventListener('click',function(){});}
//jq의 경우
title.on('click', function () {
    title.removeClass('active'); // active 모두 제거
    // $(this) == 현재 이벤트가 발생한 대상
    console.log($(this));
    $(this).addClass('active'); // 클릭한 대상만 active 적용
    // 클릭한 제목에 따라 관련 내용 보이기
    console.log($(this).index());
    const i = title.index(this); // 클릭한 title의 정확한 인덱스
    contents.hide(); // 모든 내용 숨기기
    contents.eq(i).show(); // 클릭한 index에 맞는 내용만 보여주기
});


//1. 팝업 초기 숨기기
//2. 공지사항 첫글 클릭 시 팝업 보이기
//3. 팝업 안 닫기 클릭 시 팝업 숨기기
const popup = $('.popup');
const popupClose = $('.popup #close');
const noticeFist = $('.notice a:nth-child(1');

popup.hide();
noticeFist.on('click',function(){popup.show();})
popupClose.on('click',function(){popup.hide();})
