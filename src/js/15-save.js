/* ───────── 저장 ───────── */
let S={mi:0,max:0,debt:200000000,tok:[]};const SK='pandora-hanseong-1';
const load=()=>{try{return JSON.parse(localStorage.getItem(SK))}catch{return null}};
function save(){S.money=P.money;try{localStorage.setItem(SK,JSON.stringify(S))}catch{}}

