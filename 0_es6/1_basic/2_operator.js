// [1] 논리연산자 결합

var arr = ['one','two'];
var first = arr[0];
var third = arr[2];

console.log(first); // 'one'
//console.log(second);// ??
console.log(third); // ??

// 논리연산자 결합
console.log(first||'empty'); // 
console.log(third||'empty'); //

// [2] 삼항연산자와 truthy, falsy
//var truthy = true;
//var truthy = 1; // 0이 아닌 모든 숫자
//var truthy = -1;
//var truthy = '0';
//var truthy = 'false';
//var truthy = []; 
//var truthy = {}; 

//var samhang = truthy?"참" : "거짓";
//console.log("Truthy:" + samhang);

//var falsy = false;
//var falsy = 0;
//var falsy = '';
//var falsy = null;
//var falsy = undefined;
// var falsy = NaN;

// var samhang = falsy? '참' : '거짓' ;
// console.log('falsy:' + samhang);

// [3] 요소분해 
var list = [100,200,300];
var [item1, item2, item3=1004] = list;
console.log(item1);
console.log(item2);
console.log(item3); 

[item2, item1] =[item1, item2];
console.log(item1);
console.log(item2);

// [4] 전개연산자(...)
var objOne = { hana:1, dul:2, gita:0 };
var objTwo = { sam:3,  sa:4,  gita:-1 };
var old_combined = {
    hana: objOne.hana,
    dul : objOne.dul,
    gita: objOne.gita,
    sam : objTwo.sam,
    sa  : objTwo.sa,
    gita: objTwo.gita
}
console.log(old_combined);


var new_combined = {...objOne, ...objTwo};
console.log(new_combined);

var {gita, ...others} = new_combined;
console.log(gita);
console.log(others);

// let origin = { name:'홍길동', age:22, dept:'IT'}
// let temp = origin;
// temp.name = '이순신';
// console.log(temp);
// console.log(origin);

let origin2 = { name:'홍길동', age:22, dept:'IT'}
let temp2 = {...origin2, name:'이순신'}
console.log(temp2);
console.log(origin2);
