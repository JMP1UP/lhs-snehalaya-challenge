import test from "node:test";
import assert from "node:assert/strict";
import { buildCelebration } from "./celebration.mjs";
const person=(id,kind="student",house="Bradgate")=>({id,name:id,kind,house,active:true,email:`${id}@example.invalid`});
const book=(id,ownerKey,pages=100,total=pages,date="2026-12-01")=>({id,ownerKey,title:"Fictional",author:"",start:0,current:pages,total,logs:pages?[{pages,date}]:[]});
test("awards use all eligible readers, independent metrics and all ties",()=>{
 const roster=[person("A"),person("B"),person("C","staff"),{...person("D"),active:false}];
 const data=buildCelebration(roster,[book("1","A",100,200),book("2","B",50),book("3","B",50,50,"2026-12-02"),book("4","C",40),book("5","D",1000),book("6","unknown",10)],true);
 assert.deepEqual(data.groups.student.tower.winners,[{name:"A"},{name:"B"}]);assert.deepEqual(data.groups.student.books.winners,[{name:"B"}]);assert.equal(data.groups.student.days.value,2);assert.equal(data.groups.staff.books.value,1);assert.equal(data.community.pages,1250);assert.equal(data.unmatchedReaders,1);
 assert.ok(!JSON.stringify(data).includes("example.invalid"));
});
test("zero contribution never wins or counts as a completed contribution; incomplete houses withheld",()=>{
 const empty=buildCelebration([person("A")],[{...book("0","A",0,10),start:10,current:10}],false);
 assert.equal(empty.community.finished,0);assert.deepEqual(empty.groups.student.books.winners,[]);assert.deepEqual(empty.house.leaders,[]);
});
test("house award ranks participation fraction rather than total pages and preserves ties",()=>{
 const roster=[person("A"),person("B"),person("C","staff","Charnwood")];
 const data=buildCelebration(roster,[book("1","A",1000),book("2","C",10)],true);
 assert.equal(data.house.leaders[0].name,"Charnwood");
 assert.equal(buildCelebration(roster,[book("1","A"),book("2","B"),book("3","C")],true).house.leaders.length,2);
});
test("family contributions remain in community totals without becoming student award entries",()=>{
 const data=buildCelebration([person("A")],[{...book("1","family:x:y"),householdId:"x"}],true);
 assert.equal(data.community.participants,1);assert.equal(data.community.finished,1);assert.equal(data.unmatchedReaders,0);assert.deepEqual(data.groups.student.tower.winners,[]);
 assert.throws(()=>buildCelebration([],[book("1","A"),book("1","A")]));
});
