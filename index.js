// alert('salom JS')   
// let x=10
// console.log(typeof(x))
// let y="salom";
// console.log(typeof(y))
// let z=false;
// console.log(typeof(z))
// let a;
// console.log(typeof(a))
// let b=[10,12,15,14]
// console.log(typeof(b))
// var v=10;
// console.log(typeof(v))
// var c=2;
// var c=4;
// let c=15;
// let c=15;
// 
// const d=30;
// d=25;
// console.log(d)
// 
// var f=20;
// console.log(f)
// let k=10;
// console.log(k)
// var c=7;
// console.log(c)
// c=5
// console.log(c)
// let c=20
// const l=30
// l=25


// console.log(l)
// console.log(9007199254740991)
// let a=9007199254740992;
// let another=BigInt(9007199254740993)
// let b=9007199254740995n
// console.log(another)
// console.log(typeof(a))
// console.log(typeof(b))
// let x=10; y=10; d=10;
// console.log(x+y+d)
// console.log('salom'+x)
// console.log(`aslom +${y}+${d}`);
// console.log(' Jo\'shqin')
// console.log("salom \"hamsa\" \n yangi satr")


// let x="id"; y="id";
// let a=Symbol("12345");
// let b=Symbol("12345");
// let s=Symbol("12345");
// console.log(a==b);
// console.log(b==s);
// console.log(x==y);

// let a;
// let ism=null;
// console.log(typeof(ism))

// let user={
//     ism:null,
//     id:12345678,
// }

// let a=[1,2,3,4,5];
// console.log(typeof(a));


//29.10.2025

// let x=10 ; y=5;
// console.log(x==y);
// console.log(x===y);
// console.log(x!=y);
// console.log(x!==y);
// console.log(x>y);
// console.log(x>=y);
// console.log(x<y);
// console.log(x<=y);

//If else , else if
// let yosh=Number(prompt('yushingizni kiriting'));
// if (yosh>=18 && yosh<=100){
//     console.log('siz balog\'atga to\'lgansiz')
// }else if(yosh<18){
//     console.log("siz yosh bolasiz hali!!!");
// }
// else{
//     console.log("Siz nimaga haliyam tiriksiz???")
// }

// let b=Number(prompt("balligizni yozing ,men esa baxongizni aytaman..."))
// if (b>=86){
//     console.log("sizning baxongiz 5")
// }
// else if(b<86 && b>=64){
//     console.log("sizning baxongiz 4")
// }
// else if(b<64 && b>=32){
//     console.log("sizning baxongiz 3")
// }
// else if(b<32 && b>=20){
//     console.log("sizning baxongiz 2")
// }
// else{
//     console.log("sizning baxongiz 1")
// }

// let box=0;
// let t=0;
// for (let i=1; i<=10; i++){
//     box+=i;
//     t++;
//     console.log(`qutining ${i} sikldagi qiymati: ${box}`)
// }
// console.log('umumiy yigindi teng:'+box);
// console.log(t);

// let s=Number(prompt('son yoz ,men esa uni ichidagi juft sonlarni yigindisini aytaman'))
// let box=0;
// for (let i=1; i<=s; i++){
//     if (i%2==0){
//         console.log(i);
//         box+=i
//     }
// }
// console.log('juft sonlarni yigindisi:'+box)

// for(let i=2; i<=20; i++){
//     let t=0;
//     for(let j=1; j<=i; j++){
//         if (i%j==0){
//             t++;
//         }
//     }
//     if (t==2){
//         console.log(`${i} bu raqam tub son`)
//     }
// }  

// for(let i=2; i<=10 ; i++){
//     for(let j=1; j<=10; j++){
//         console.log(`${i}x${j}=${i*j}`)
//     }
// }

// for(let i=1; i<=100; i++){
//     if (i%3==0 && i%5==0){
//         console.log(i)
//     }
// }


//04.11.2025

// let n=Number(prompt("son:"));
// let a=1;
// for (let i=1; i<=n; i++){
//     a*=i
//     console.log(a)
// }
// console.log(`${n} faktarial = ${a}`)


// let n=Number(prompt("son:"));
// let a=0;
// for (let i=1;i<=n;i++){
//     a+=i
//     console.log(a)
// }
// console.log(`javob: ${a/n}`)

// let n=Number(prompt("son:"));
// let a=0;t=0;
// for (let i=1; i<=n;i++){
//     if (i%3==0 && i%4==0){
//         console.log(i);
//         a+=i;
//         t++;
//     }
// }
// console.log(`javob: ${a/t}`)

// 06.11.2025
// FIBONACHI

// let n=10;
// let a=0; b=1;

// for (let i=0; i<n;i++){
//     console.log(a);
//     let temp=a+b;
//     a=b;
//     b=temp;
// }

// MASIVLAR

// const cars=["ferrari","bmw","Audi","chevrolet","zzz"]
// console.log(cars)
// document.getElementById('demo').innerHTML=cars;
// console.log(cars[1]);
// console.log(cars[4]);
// cars[5]="byd";
// cars[4]='aaa';
// cars[6]="mashina";
// cars[7]="машина";
// cars[8]="hyundai";
// cars[9]="CHERY";
// cars[10]="JAGUAR";
// cars[11]="HONDA";
// console.log(cars[5]);
// console.log(cars[6]);
// console.log(cars[7]);
// console.log(cars[8]);
// console.log(cars[9]);
// console.log(cars[10]);
// console.log(cars[11]);
// console.log(cars.length)

// concat

// const g1=['Sarvar','Hayotxon','Nozima'];
// const g2=["Behruz",'Erkinov','Bonu','Nurbek'];
// const g3=["Sardor", 'Nodir','Aslber','sarvar'];
// const umumiy=g1.concat(g2);
// const sinf=umumiy.concat(g3);
// console.log(sinf);  
// document.getElementById('demo').innerHTML=sinf.toString()
// document.getElementById('demo').innerHTML=sinf.join(' ')
// console.log(sinf.at(-3));  
// console.log(sinf.at(6));    
// console.log(sinf.pop());  
// console.log(sinf.pop()); //oxirgisini o'chiradi 
// console.log(sinf.shift());// boshindagisini o'chiradi
// console.log(sinf.shift());
// const newg3=g3.push('Bahora');
// console.log(newg3[4]);
// console.log(g3.unshift("Shohriyor"));

// 11.11.2025 massivlar

// const g1=['Sarvar','Hayotxon','Nozima'];
// const g2=["Behruz",'Erkinov','Bonu','Nurbek'];
// const g3=["Sardor", 'Nodir','Aslber','Sarvar'];
// const umumiy=g1.concat(g2);
// const sinf=umumiy.concat(g3);
// console.log(sinf); 
// console.log(sinf.indexOf('Hayotxon' ))//boshidan boshlab qidiradi ,agar mavjud bo'lmasa -1 qaytaradi 
// console.log(sinf.lastIndexOf('Sarvar'))//ohiridan boshlab qidiradi , bor bo'lsa indexini aytadi
// console.log(sinf.includes('Joshqin')) //false(yoq bo'lsa) yoki true(bor bo'lsa) qaytaradi

// let numbers=[10,20,30,40,50];
// let num2=[2,4,1,5,8,3,0,7,9,10]
// let found=numbers.find((num) => num%15!==0);//elementni ozini chiqaradi
// console.log(found);
// let infound=numbers.findIndex((s)=> s/10==3);//indexsini topib beradi
// console.log(infound)
// let filtfound=numbers.filter((f) => f>=20);//shartga mos bo'ladigan barcha elementni chiqarish
// console.log(filtfound); 
// let filfound=num2.filter((d) => d>5);
// console.log(filfound);

// let somfound=num2.some((so) => so>=7);//orasida bor bo'lsa true qaytaradi,bo'lmasa false
// console.log(somfound);
// let everfound=num2.every((e)=> e>=3);//hammasiga tegishli , agar hammasi berilgan elementdan katta yoki kichik bol'sa true, agar orasida berilgan funksiyaga teskari boladiganlar bo'lsa false qaytaradi 
// console.log(everfound);

// let uzunfound=sinf.filter((l) => l.length>=7);//royhatni ichidagi elementlarni uzunligi togri kelganini chiqaradi
// console.log(uzunfound);


// 13.11.2025  Massivlar

// let harf=['A','b','B',5,'a','D','E','e','d'];
// console.log(harf);
// console.log(harf.sort());//elementlarni tartiblaydi

// let q1=['Sarvar','Shodiyor','Hayotxon','Bonu'];
// let q2=['Bekhruz','E.Aslbek','Nozima','Nurbek'];
// let q3=['Bahoroy','Sardor','J.Aslbek','Nodirbek'];
// let u=q1.concat(q2);
// let s=u.concat(q3);
// console.log(s.sort());//alfavit boyicha tartiblaydi

// let son=[100,45,7,89,0,2,5,22,47,84];
// console.log(son.sort())//1chi soniga qarab saralaydi
// console.log(son.sort((a,b)=>a-b));//son boyicha tartiblaydi (увелечение)
// console.log(son.sort((a,b)=>b-a));//son boyicha tartiblaydi (убывание)

// let natija=[
//     {ism:'Sarvar',baho:65 ,mk:26},
//     {ism:'Shodiyor',baho:50 , mk:12},
//     {ism:'Hayotxon',baho:80, mk:8},
//     {ism:'Bonu',baho:77,mk:13}
// ]
// console.log(natija.sort((a,b)=> b.baho-a.baho));
// console.log(natija.sort((a,b)=> a.mk-b.mk));

// 15.11.2025 massivlar

// let ms=['Sarvar','Shodiyor','Hayotxon','Behruz','Aslbek','Nurbek','Bahora',1,'Nodirbek','bonu'];
// console.log(ms);
// console.log(ms.sort());
// console.log(ms.sort((a,b)=> a.localeComapre(b)));
// console.log(ms.sort(()=> 0.5 - Math.random()));

// 18.11.2025

// let rson=[1,2,3,4,5,6];
// console.log(rson.reverse())// sort tartiblasa ,bu teskari qiladi , '6,5,4,3,2,1' deb chiqaradi


// let i=['Olim','Iskandar','Ali','Muhammad','Bobur'];
// console.log(i.sort((a,b)=>b.length-a.length));

// let s=[
//     new Date('2023-05-15'),
//     new Date('2021-10-07'),
//     new Date('2022-12-25'),
//     new Date('2024-01-01')
// ];
// s.sort((a,b)=>b-a)
// console.log(s)

// let sonlar=[12,5,8,130,44,27,33,90];
// console.log(sonlar.filter(num=>num%2==0).sort((a,b)=> a-b).filter(num => num%4==0).find(a=>a%6==0))

//20.11.2025

// let talabalar=[
//     {ism:'A',baho:85},
//     {ism:'B',baho:70},
//     {ism:'C',baho:90},
//     {ism:'D',baho:60}
// ]
// console.log(talabalar)
// console.log(talabalar.filter((a)=>a.baho>=80))

// let m="JavaScript dasturlash tili juda qiziqarli va kuchli";
// console.log(m)
// let u=m.split(' ');
// console.log(u.filter((a)=> a.length >=5))

// let mevalar=['olma','gilos','nok','uzum']
// mevalar.forEach((m,index) => {
//     console.log(`${index+8} - ${m}`)
// })

// let s=[1,2,3,4,5];
// console.log(s.map(i => i ** 3))
// console.log(s.forEach((q)=>{
//     console.log(q**3)
// }))

// let o=[
//     {i:"A", b:95},
//     {i:'B',b:78},
//     {i:'V',b:56},
//     {i:'T',b:40}
// ]
// console.log(o.forEach((m,i)=> {
//     console.log(`${i+1}) ${m.i} - ${m.b} ball`)
// }))


// 06.12.2025

// OBJECTS

let person= {
    name:"Hayotxon",
    age: 15,
    manzil: "Navroz MFY",
    talim:{
        mk: 13,
        sinf:9,
        osono:24,
    },
    info:function(){
        return `user's name is ${this.name}, she is ${this.age} years old, and she is from ${this.manzil}`
    }
}
console.log(person)
console.log(person.age)
person.name="Bonu"
person.manzil="Chobolonchi MFY"
console.log(person)
person.pid="AD4327466" //ustozni parport raqami
// delete person.age;
// console.log(person);
console.log(person.info())
console.log(person['age'])
console.log(person.talim.osono)
console.log(Object.keys(person)) // kalit sozlarni
console.log(Object.values(person)) //qiymatlarini
console.log(Object.entries(person)) //massivga aylantirib beradi

let a={ism:"Behruz"};
let b={fam: "Yunusboyev"};
console.log(Object.assign(a,b)) //koshish